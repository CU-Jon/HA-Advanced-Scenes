"""Short-lived, connection-owned live previews. No temporary HA scene entities."""

import asyncio
import logging
from uuid import uuid4

from homeassistant.core import Context, callback
from homeassistant.exceptions import ServiceValidationError

from .capture import copy_states

_LOGGER = logging.getLogger(__name__)
PREVIEW_SECONDS = 300


class Preview:
    """Keep the original values on the server until one idempotent restore finishes."""

    def __init__(self, runtime, connection, context, scene):
        self.runtime = runtime
        self.connection = connection
        self.context = context
        self.library = runtime.library
        self.scene = scene
        self.id = uuid4().hex
        self.originals = {}
        self.contexts = {}
        self.ready = asyncio.Event()
        self.ending = asyncio.Event()
        self.timer = None
        self.restore_task = None

    async def start(self):
        if self.connection in self.runtime.previews:
            raise ServiceValidationError("Finish the current live preview first")
        self.runtime.previews[self.connection] = self
        # HA calls subscription cleanup on disconnect, including during execution.
        self.connection.subscriptions[self.id] = self.schedule_restore
        try:
            report = await self.runtime.engine.run(
                self.library, self.scene, self.context, preview=self
            )
            self.timer = self.runtime.hass.loop.call_later(PREVIEW_SECONDS, self.schedule_restore)
            return {**report, "preview_id": self.id, "timeout": PREVIEW_SECONDS}
        except Exception, asyncio.CancelledError:
            self.schedule_restore()
            raise
        finally:
            self.ready.set()

    def remember(self, state, settings, steps):
        eid = state.entity_id
        row = copy_states({eid: state})["targets"][0]
        row.pop("settings", None)
        power_only = row.keys() == {"entity_id", "power"}
        # Keep pacing and native temperature workarounds. Ignore draft filters and
        # stale device reports when putting the actual captured attributes back.
        row["settings"] = {
            **settings,
            "trust_attributes": False,
            "force_power": state.state == "off" or steps[0].service == "turn_off" or power_only,
            "brightness_mode": "apply",
            "color_mode": "apply",
            "transition": 0,
        }
        self.originals[eid] = row
        self.contexts[eid] = state.context.id

    def superseded(self, state):
        """Respect newer explicit user/automation changes. Allow delayed device echoes."""
        context = state.context
        known = (self.contexts[state.entity_id], self.context.id)
        return (
            context.id not in known
            and context.parent_id != self.context.id
            and bool(context.user_id or context.parent_id)
        )

    async def ended_after_delay(self, delay_ms):
        """Allow a blocking service to finish but interrupt pacing on disconnect."""
        if delay_ms and not self.ending.is_set():
            try:
                async with asyncio.timeout(delay_ms / 1000):
                    await self.ending.wait()
            except TimeoutError:
                pass
        return self.ending.is_set()

    @callback
    def schedule_restore(self):
        if self.restore_task is None:
            self.ending.set()
            self.restore_task = self.runtime.hass.async_create_task(
                self._restore(), "Advanced Scenes restore preview", eager_start=False
            )
        return self.restore_task

    async def restore(self):
        return await asyncio.shield(self.schedule_restore())

    async def _restore(self):
        await self.ready.wait()
        if self.timer:
            self.timer.cancel()
        engine = self.runtime.engine
        try:
            return await engine.run(
                self.library,
                {
                    "name": f"Restore preview · {self.scene['name']}",
                    "targets": list(self.originals.values()),
                },
                Context(user_id=self.context.user_id, parent_id=self.context.id),
                preview=self,
                restoring=True,
            )
        except Exception as err:
            _LOGGER.warning("Preview restore failed: %s", err)
            return {"error": str(err) or "Could not restore preview", "results": []}
        finally:
            for eid in self.originals:
                if engine.preview_owners.get(eid) is self:
                    del engine.preview_owners[eid]
            self.connection.subscriptions.pop(self.id, None)
            self.runtime.previews.pop(self.connection, None)
