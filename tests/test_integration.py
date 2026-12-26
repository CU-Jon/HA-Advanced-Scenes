"""End-to-end Core lifecycle, services, migration and WebSocket tests."""

import pytest
from homeassistant.core import Context
from homeassistant.exceptions import HomeAssistantError
from homeassistant.setup import async_setup_component
from pytest_homeassistant_custom_component.common import async_mock_service

from custom_components.advanced_scenes.capture import import_native
from custom_components.advanced_scenes.const import DOMAIN
from custom_components.advanced_scenes.engine import expand
from custom_components.advanced_scenes.model import empty_library


def scene():
    return {
        "id": "a" * 32,
        "name": "Evening",
        "targets": [
            {"entity_id": "light.desk", "power": "on", "brightness": 65, "rgb_color": [255, 30, 0]}
        ],
    }


async def test_config_flow(hass):
    result = await hass.config_entries.flow.async_init(DOMAIN, context={"source": "user"})
    assert result["type"] == "form"
    result = await hass.config_entries.flow.async_configure(result["flow_id"], {})
    assert result["type"] == "create_entry"
    await hass.async_block_till_done()
    result = await hass.config_entries.flow.async_init(DOMAIN, context={"source": "user"})
    assert result["type"] == "abort"


async def test_platform(hass, entry):
    lib = empty_library()
    lib["scenes"] = [scene()]
    lib["scenes"][0]["icon"] = "custom:reading-lamp"
    await entry.runtime_data.save(lib)
    await hass.async_block_till_done()
    assert hass.states.get("scene.evening")
    assert hass.states.get("scene.evening").attributes["icon"] == "custom:reading-lamp"
    hass.states.async_set("light.desk", "off")
    calls = async_mock_service(hass, "light", "turn_on")
    await hass.services.async_call(
        "scene", "turn_on", {"entity_id": "scene.evening"}, blocking=True
    )
    assert len(calls) == 3
    assert calls[0].data == {"entity_id": "light.desk"}
    assert calls[1].data["brightness"] == 65
    assert calls[2].data["rgb_color"] == [255, 30, 0]
    assert hass.states.get("scene.evening").state != "unknown"
    with pytest.raises(HomeAssistantError, match="Another editor"):
        await entry.runtime_data.save(lib)
    lib["revision"] = 1
    lib["scenes"][0]["name"] = "Late"
    await entry.runtime_data.save(lib)
    assert hass.states.get("scene.evening").name == "Late"
    assert await hass.config_entries.async_reload(entry.entry_id)
    await hass.async_block_till_done()
    assert hass.states.get("scene.evening").name == "Late"
    await entry.runtime_data.save(dict(empty_library(), revision=2))
    await hass.async_block_till_done()
    assert hass.states.get("scene.evening") is None


async def test_actions(hass, entry):
    hass.states.async_set("light.desk", "on", {"brightness": 65})
    calls = async_mock_service(hass, "light", "turn_on")
    data = {"entity_id": "light.desk", "brightness_step": 10}
    report = await hass.services.async_call(
        DOMAIN, "turn_on", dict(data, dry_run=True), blocking=True, return_response=True
    )
    assert report["results"][0]["commands"][0]["data"] == {"brightness": 75}
    assert not calls
    await hass.services.async_call(DOMAIN, "turn_on", data, blocking=True)
    assert calls[0].data["brightness"] == 75
    off = async_mock_service(hass, "light", "turn_off")
    await hass.services.async_call(DOMAIN, "toggle", data, blocking=True)
    assert off[0].data == {"entity_id": "light.desk"}


async def test_native_import(hass, entry):
    assert await async_setup_component(hass, "scene", {})
    await hass.services.async_call(
        "scene",
        "create",
        {
            "scene_id": "source",
            "entities": {"light.desk": {"state": "on", "brightness": 42}, "switch.tv": "off"},
        },
        blocking=True,
    )
    await hass.async_block_till_done()
    data = import_native(hass, "scene.source")
    await hass.services.async_call("scene", "delete", {"entity_id": "scene.source"}, blocking=True)
    await hass.async_block_till_done()
    assert data["targets"] == [
        {"entity_id": "light.desk", "power": "on", "brightness": 42},
        {"entity_id": "switch.tv", "power": "off"},
    ]
    data.pop("warnings")
    data["name"] = "Independent"
    await entry.runtime_data.save(dict(empty_library(), scenes=[data]))
    hass.states.async_set("light.desk", "on")
    hass.states.async_set("switch.tv", "on")
    lights = async_mock_service(hass, "light", "turn_on")
    switches = async_mock_service(hass, "switch", "turn_off")
    await hass.services.async_call(
        "scene", "turn_on", {"entity_id": "scene.independent"}, blocking=True
    )
    assert lights[0].data["brightness"] == 42
    assert switches[0].data["entity_id"] == "switch.tv"


async def test_ws(hass, entry, hass_ws_client):
    ws = await hass_ws_client()
    await ws.send_json({"id": 1, "type": "advanced_scenes/editor", "op": "load"})
    msg = await ws.receive_json()
    assert msg["success"], msg
    assert msg["result"]["library"] == empty_library()


async def test_groups(hass, entry):
    hass.states.async_set("light.office", "on", {"entity_id": ["light.front", "light.desk"]})
    hass.states.async_set("light.front", "on", {"entity_id": ["light.lamp", "light.desk"]})
    rows = scene()["targets"] + [{"entity_id": "light.office", "power": "off"}]
    assert expand(hass, rows) == {"light.lamp": rows[1], "light.desk": rows[0]}
    hass.states.async_set("light.lamp", "on", {"entity_id": ["light.office"]})
    with pytest.raises(HomeAssistantError, match="Circular"):
        expand(hass, rows)


async def test_unavailable(hass, entry):
    runtime = entry.runtime_data
    report = await runtime.engine.run(runtime.library, scene(), Context())
    assert report["results"][0]["status"] == "unavailable"
