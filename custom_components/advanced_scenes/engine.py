"""Coordinate callers across the scene platform, editor and direct actions."""

import asyncio
import logging
from collections import deque
from dataclasses import asdict
from datetime import UTC, datetime
from time import monotonic
from weakref import WeakValueDictionary

from homeassistant.auth.permissions.const import POLICY_CONTROL, POLICY_READ
from homeassistant.core import Context, HomeAssistant
from homeassistant.exceptions import HomeAssistantError, ServiceValidationError, Unauthorized
from homeassistant.helpers import device_registry as dr
from homeassistant.helpers import entity_registry as er

from .planner import plan, resolve_settings

_LOGGER = logging.getLogger(__name__)


def metadata_for(hass, entity_id):
    """Look up live registry information, allowing unregistered lights."""
    result = {"entity_id": entity_id}
    if entry := er.async_get(hass).async_get(entity_id):
        result.update(integration=entry.platform, device_id=entry.device_id)
        if entry.device_id and (device := dr.async_get(hass).async_get(entry.device_id)):
            result.update(manufacturer=device.manufacturer, model=device.model)
    return result


def expand(hass, targets):
    """Collapse overlapping groups. Closest definition wins, then last in order."""
    leaves = {}
    depths = {}
    visited = 0

    def visit(row, eid, path):
        nonlocal visited
        visited += 1
        if visited > 10000 or len(path) > 32:
            raise ServiceValidationError("Group expansion limit exceeded")
        if eid in path:
            raise ServiceValidationError(f"Circular membership at {eid}")
        state = hass.states.get(eid)
        if state and eid.startswith("light."):
            members = state.attributes.get("entity_id") or state.attributes.get("group_entities")
            if isinstance(members, (list, tuple, set)) and members:
                for member in members:
                    if not isinstance(member, str) or not member.startswith("light."):
                        raise ServiceValidationError(f"Invalid light group member in {eid}")
                    visit(row, member, (*path, eid))
                return
        if len(path) <= depths.get(eid, 33):
            depths[eid] = len(path)
            leaves[eid] = row

    for row in targets:
        visit(row, row["entity_id"], ())
    if len(leaves) > 500 or not leaves:
        raise ServiceValidationError("Select between 1 and 500 devices after group expansion")
    return leaves


def elapsed(start):
    return round((monotonic() - start) * 1000, 1)


def raise_failed(report):
    failed = [
        result["entity_id"]
        for result in report["results"]
        if result["status"] in ("error", "unavailable")
    ]
    if failed:
        raise HomeAssistantError(
            f"Advanced Scenes failed for {', '.join(failed[:10])}. See Activity for details."
        )


class Engine:
    """Queue complete sequences FIFO per leaf. Unrelated devices can run together."""

    def __init__(self, hass: HomeAssistant):
        self.hass = hass
        self.history = deque(maxlen=30)
        self._locks = WeakValueDictionary()
        self._slots = asyncio.Semaphore(16)
        self._tasks = set()
        self.preview_owners = {}
        self.closed = False

    async def close(self):
        """Cancel pending commands when the entry unloads."""
        self.closed = True
        for task in self._tasks:
            task.cancel()
        await asyncio.gather(*self._tasks, return_exceptions=True)

    async def run(
        self,
        library,
        scene,
        context: Context,
        *,
        dry=False,
        overrides=None,
        preview=None,
        restoring=False,
    ):
        started = monotonic()
        report = {"name": scene["name"], "dry_run": dry, "started": datetime.now(UTC).isoformat()}
        # Rollback must address exactly the original leaves, even if groups changed.
        leaves = (
            {row["entity_id"]: row for row in scene["targets"]}
            if restoring
            else expand(self.hass, scene["targets"])
        )
        if context and context.user_id:
            user = await self.hass.auth.async_get_user(context.user_id)
            ids = set(leaves) | {r["entity_id"] for r in scene["targets"]}
            if user is None or not all(
                user.permissions.check_entity(eid, policy)
                for eid in ids
                for policy in (POLICY_CONTROL, POLICY_READ)
            ):
                raise Unauthorized
        if self.closed or (not restoring and len(self._tasks) + len(leaves) > 1500):
            raise HomeAssistantError("Advanced Scenes is unloading or its command queue is full")
        tasks = []
        for eid, row in leaves.items():
            task = self.hass.async_create_task(
                self._execute(
                    library, scene, row, eid, context, dry, overrides or {}, preview, restoring
                ),
                f"Advanced Scenes {eid}",
            )
            tasks.append(task)
            self._tasks.add(task)
            task.add_done_callback(self._tasks.discard)
        report["results"] = await asyncio.gather(*tasks)
        report["duration_ms"] = elapsed(started)
        self.history.appendleft(report)
        return report

    async def _execute(self, library, scene, row, eid, context, dry, overrides, preview, restoring):
        start = monotonic()
        result = {
            "entity_id": eid,
            "source": row["entity_id"],
            "commands": [],
            "notes": [],
            "status": "skipped",
        }
        try:

            async def work():
                result["queue_ms"] = elapsed(start)
                state = self.hass.states.get(eid)
                result["initial"] = state.state if state else "missing"
                if not state or state.state not in ("on", "off"):
                    result["status"] = "unavailable"
                    return
                if restoring:
                    if self.preview_owners.get(eid) is not preview or preview.superseded(state):
                        result["notes"].append("A newer command took precedence over this preview")
                        return
                    if eid.startswith("light.") and (
                        state.attributes.get("entity_id") or state.attributes.get("group_entities")
                    ):
                        raise ServiceValidationError("Original light is now a group")
                settings, profiles = resolve_settings(
                    library, scene, row, metadata_for(self.hass, eid), overrides
                )
                result.update(settings=settings, profiles=profiles)
                steps = plan({**row, "entity_id": eid}, state, settings, result["notes"])
                if not steps:
                    result["notes"].append("No command required")
                    return
                if not dry and not restoring:
                    if preview is not None:
                        if preview.ending.is_set():
                            result["notes"].append("Preview ended before execution")
                            return
                        if eid in self.preview_owners:
                            raise ServiceValidationError(
                                "Another live preview is using this device"
                            )
                        # Snapshot only when ready to send, inside the same per-device lock.
                        preview.remember(state, settings, steps)
                        self.preview_owners[eid] = preview
                    else:
                        self.preview_owners.pop(eid, None)
                for step in steps:
                    if preview is not None and not restoring:
                        if await preview.ended_after_delay(step.delay_ms):
                            result["notes"].append("Preview ended during execution")
                            result["status"] = "sent" if result["commands"] else "skipped"
                            return
                    elif not dry and step.delay_ms:
                        await asyncio.sleep(step.delay_ms / 1000)
                    command = asdict(step)
                    result["commands"].append(command)
                    if dry:
                        continue
                    if self.closed:
                        raise HomeAssistantError("Unloading")
                    command["at_ms"] = elapsed(start)
                    sent = monotonic()
                    try:
                        async with asyncio.timeout(30):
                            await self.hass.services.async_call(
                                eid.split(".", 1)[0],
                                step.service,
                                {"entity_id": eid, **step.data},
                                blocking=True,
                                context=context,
                            )
                    finally:
                        command["duration_ms"] = elapsed(sent)
                result["status"] = "planned" if dry else "sent"

            if dry:
                await work()
            else:
                async with self._locks.setdefault(eid, asyncio.Lock()), self._slots:
                    await work()
        except Exception as err:
            result["status"] = "error"
            result["error"] = f"{type(err).__name__}: {err}"[:300]
            _LOGGER.warning("Execution failed for %s: %s", eid, result["error"])
        result["duration_ms"] = elapsed(start)
        return result
