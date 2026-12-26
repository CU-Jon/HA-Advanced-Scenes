"""Cross-caller coordination and partial failure isolation."""

import asyncio

import pytest
from homeassistant.core import Context
from homeassistant.exceptions import HomeAssistantError, Unauthorized
from homeassistant.helpers.service import async_get_all_descriptions

from custom_components.advanced_scenes.const import DOMAIN


async def test_concurrent(hass, entry):
    first = asyncio.Event()
    release = asyncio.Event()
    b_done = asyncio.Event()
    calls = []

    async def record(call):
        eid = call.data["entity_id"]
        calls.append((eid, call.data.get("brightness")))
        if len(calls) == 1:
            first.set()
            await release.wait()
        if eid == "light.b":
            b_done.set()

    hass.services.async_register("light", "turn_on", record)
    for eid in ["light.a", "light.b"]:
        hass.states.async_set(eid, "on", {"brightness": 12})

    async def send(eid, level):
        await hass.services.async_call(
            DOMAIN,
            "turn_on",
            {"entity_id": eid, "brightness": level, "repeats": 1, "step_delay_ms": 0},
            blocking=True,
        )

    async with asyncio.timeout(3):
        one = asyncio.create_task(send("light.a", 20))
        await first.wait()
        two = asyncio.create_task(send(["light.a", "light.b"], 40))
        await b_done.wait()
        assert ("light.a", 40) not in calls
        release.set()
        await asyncio.gather(one, two)
    assert [v for eid, v in calls if eid == "light.a"] == [20, 20, 40, 40]


async def test_failures(hass, entry):
    async def fail_a(call):
        if call.data["entity_id"] == "light.a":
            raise HomeAssistantError("Simulated transport failure")

    hass.services.async_register("light", "turn_on", fail_a)
    for eid in ("light.a", "light.b"):
        hass.states.async_set(eid, "off")
    data = {
        "entity_id": ["light.a", "light.b", "light.missing"],
        "brightness_pct": 50,
        "power_delay_ms": 0,
    }
    report = await hass.services.async_call(
        DOMAIN, "turn_on", data, blocking=True, return_response=True
    )
    assert [r["status"] for r in report["results"]] == ["error", "sent", "unavailable"]
    assert len(report["results"][0]["commands"]) == 1
    with pytest.raises(HomeAssistantError, match="light.a"):
        await hass.services.async_call(DOMAIN, "turn_on", data, blocking=True)


async def test_permissions(hass, entry):
    with pytest.raises(Unauthorized):
        await hass.services.async_call(
            DOMAIN,
            "turn_on",
            {"entity_id": "light.desk", "dry_run": True},
            context=Context(user_id="unknown"),
            blocking=True,
        )


async def test_description(hass, entry):
    desc = (await async_get_all_descriptions(hass))[DOMAIN]
    assert "sequence" in desc["turn_on"]["fields"]
    assert desc["toggle"]["response"]["optional"]
