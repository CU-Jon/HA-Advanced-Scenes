"""Exercise preview ownership, restoration and safety through the real editor socket."""

import asyncio

import pytest
from homeassistant.core import Context
from homeassistant.exceptions import HomeAssistantError
from pytest_homeassistant_custom_component.common import async_mock_service

from custom_components.advanced_scenes.const import DOMAIN

SCENE = {
    "id": "b" * 32,
    "name": "Evening",
    "targets": [{"entity_id": "light.desk", "power": "on", "brightness": 200}],
    "settings": {"power_delay_ms": 0, "step_delay_ms": 0},
}


async def request(ws, n, op, success=True, **args):
    await ws.send_json({"type": "advanced_scenes/editor", "id": n, "op": op, **args})
    async with asyncio.timeout(5):
        msg = await ws.receive_json()
    assert msg["success"] == success, msg
    return msg["result"] if success else msg["error"]


async def start(ws, scene=SCENE, success=True):
    return await request(ws, 1, "run", scene=scene, dry_run=False, success=success)


async def test_group_restore_capture_each_leaf_once(hass, entry, hass_ws_client):
    hass.states.async_set(
        "light.desk",
        "on",
        {
            "brightness": 52,
            "color_mode": "color_temp",
            "color_temp_kelvin": 5076,
            "supported_color_modes": ["hs", "color_temp"],
            "hs_color": (4, 50),
        },
    )
    hass.states.async_set("light.b", "off")
    hass.states.async_set("switch.strip", "on")
    hass.states.async_set("light.group", "on", {"entity_id": ["light.b", "light.inner"]})
    hass.states.async_set("light.inner", "on", {"entity_id": ["light.desk", "light.b"]})
    on = async_mock_service(hass, "light", "turn_on")
    off = async_mock_service(hass, "light", "turn_off")
    async_mock_service(hass, "switch", "turn_off")
    switches = async_mock_service(hass, "switch", "turn_on")
    ws = await hass_ws_client()
    scene = SCENE | {
        "settings": SCENE["settings"]
        | {"force_color_temp_change": True, "color_temp_delay_ms": 0, "color_mode": "ignore"},
        "targets": [
            {"entity_id": "light.group", "power": "on"},
            *SCENE["targets"],
            {"entity_id": "switch.strip", "power": "off"},
            {"entity_id": "light.unknown", "power": "on"},
        ],
    }
    preview = await start(ws, scene)
    assert len(on) == 2
    hass.states.async_set("light.group", "on", {"entity_id": ["light.new"]})
    restored = await request(ws, 2, "restore", preview_id=preview["preview_id"])
    assert [item["status"] for item in restored["results"]] == ["sent"] * 3
    assert off[0].data == {"entity_id": "light.b"}
    assert [c.data for c in on[2:]] == [
        {"entity_id": "light.desk", "brightness": 52},
        {"entity_id": "light.desk", "color_temp_kelvin": 5000},
        {"entity_id": "light.desk", "color_temp_kelvin": 5076},
    ]
    assert switches[0].data == {"entity_id": "switch.strip"}
    assert entry.runtime_data.engine.history[0]["name"].startswith("Restore preview")
    assert not entry.runtime_data.previews
    assert not entry.runtime_data.engine.preview_owners
    await request(ws, 3, "restore", False, preview_id=preview["preview_id"])
    assert len(off) == 1


@pytest.mark.parametrize("exit_mode", ["close", "timeout", "disconnect", "reload"])
async def test_exit_paths(hass, entry, hass_ws_client, monkeypatch, exit_mode):
    hass.states.async_set("light.desk", "on", {"brightness": 12})
    calls = []
    restored = asyncio.Event()

    async def record(call):
        calls.append(call.data["brightness"])
        if len(calls) == 2:
            restored.set()

    hass.services.async_register("light", "turn_on", record)
    if exit_mode == "timeout":
        monkeypatch.setattr("custom_components.advanced_scenes.preview.PREVIEW_SECONDS", 0.01)
    ws = await hass_ws_client()
    preview = await start(ws)
    if exit_mode == "close":
        await request(ws, 2, "restore", preview_id=preview["preview_id"])
    elif exit_mode == "disconnect":
        await ws.close()
    elif exit_mode == "reload":
        assert await hass.config_entries.async_reload(entry.entry_id)
    async with asyncio.timeout(3):
        await restored.wait()
    assert calls == [200, 12]


@pytest.mark.parametrize("external", [True, False])
async def test_newer_change_wins(hass, entry, hass_ws_client, external):
    hass.states.async_set("light.desk", "on", {"brightness": 12})
    calls = async_mock_service(hass, "light", "turn_on")
    ws = await hass_ws_client()
    preview = await start(ws)
    if external:
        hass.states.async_set(
            "light.desk", "on", {"brightness": 92}, context=Context(user_id="another")
        )
    else:
        await hass.services.async_call(
            DOMAIN, "turn_on", {"entity_id": "light.desk", "brightness": 92}, blocking=True
        )
    report = await request(ws, 2, "restore", preview_id=preview["preview_id"])
    assert report["results"][0]["status"] == "skipped"
    assert all(c.data.get("brightness") != 12 for c in calls)


async def test_connection_ownership_and_dry_run(hass, entry, hass_ws_client):
    hass.states.async_set("light.desk", "on", {"brightness": 12})
    calls = async_mock_service(hass, "light", "turn_on")
    first, second = await hass_ws_client(), await hass_ws_client()
    preview = await start(first)
    refused = await start(second)
    assert refused["results"][0]["status"] == "error"
    await request(second, 2, "restore", False, preview_id=preview["preview_id"])
    await request(second, 3, "restore", preview_id=refused["preview_id"])
    await request(first, 2, "run", False, scene=SCENE, dry_run=False)
    dry = await request(first, 3, "run", scene=SCENE)
    assert "preview_id" not in dry and len(calls) == 1
    await request(first, 4, "restore", preview_id=preview["preview_id"])
    assert len(calls) == 2


async def test_partial_failure_still_restores(hass, entry, hass_ws_client):
    hass.states.async_set("light.desk", "on", {"brightness": 12})
    recorded = []

    async def record(call):
        recorded.append(call.data["brightness"])
        if len(recorded) == 1:
            raise HomeAssistantError("Failed after sending")

    hass.services.async_register("light", "turn_on", record)
    ws = await hass_ws_client()
    preview = await start(ws)
    assert preview["results"][0]["status"] == "error"
    await request(ws, 2, "restore", preview_id=preview["preview_id"])
    assert recorded == [200, 12]


async def test_disconnect_mid_command(hass, entry, hass_ws_client):
    hass.states.async_set("light.desk", "on", {"brightness": 12})
    sent, finish, restored = asyncio.Event(), asyncio.Event(), asyncio.Event()
    levels = []

    async def record(call):
        levels.append(call.data["brightness"])
        if len(levels) == 1:
            sent.set()
            await finish.wait()
        else:
            restored.set()

    hass.services.async_register("light", "turn_on", record)
    ws = await hass_ws_client()
    scene = SCENE | {"settings": {"repeats": 2, "step_delay_ms": 10}}
    await ws.send_json(
        {"id": 1, "type": "advanced_scenes/editor", "op": "run", "scene": scene, "dry_run": False}
    )
    async with asyncio.timeout(3):
        await sent.wait()
        session = next(iter(entry.runtime_data.previews.values()))
        try:
            await ws.close()
            await session.ending.wait()
        finally:
            finish.set()
        await restored.wait()
        await session.restore()
    assert levels == [200, 12, 12, 12]


async def test_unavailable_during_restore(hass, entry, hass_ws_client):
    hass.states.async_set("light.desk", "on", {"brightness": 12})
    calls = async_mock_service(hass, "light", "turn_on")
    ws = await hass_ws_client()
    preview = await start(ws)
    hass.states.async_set("light.desk", "unavailable")
    report = await request(ws, 2, "restore", preview_id=preview["preview_id"])
    assert report["results"][0]["status"] == "unavailable"
    assert len(calls) == 1
    assert not entry.runtime_data.engine.preview_owners
