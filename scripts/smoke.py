"""Exercise the packaged component in a disposable Core installation on loopback."""

import asyncio
import tempfile
from zipfile import ZipFile

import aiohttp
from homeassistant import bootstrap, loader
from homeassistant.auth.const import GROUP_ID_ADMIN
from homeassistant.components import light
from homeassistant.config_entries import ConfigEntryState
from homeassistant.core import HomeAssistant
from package import package


class TestLight(light.LightEntity):
    """Local recording device behind Core's real light platform and services."""

    _attr_should_poll = False
    _attr_is_on = False
    _attr_name = "Test"
    _attr_supported_color_modes = {light.ColorMode.RGB, light.ColorMode.COLOR_TEMP}
    _attr_color_mode = light.ColorMode.RGB
    _attr_min_color_temp_kelvin = 2202
    _attr_max_color_temp_kelvin = 6493
    _attr_color_temp_kelvin = 5076
    _attr_rgb_color = (255, 255, 255)
    _attr_brightness = 200

    def __init__(self):
        self.commands = []

    async def async_turn_on(self, **kwargs):
        self.commands.append(kwargs)
        self._attr_is_on = True
        self._attr_brightness = kwargs.get("brightness", self._attr_brightness)
        self._attr_rgb_color = kwargs.get("rgb_color", self._attr_rgb_color)
        if "color_temp_kelvin" in kwargs:
            self._attr_color_mode = light.ColorMode.COLOR_TEMP
            self._attr_color_temp_kelvin = kwargs["color_temp_kelvin"]
        elif "rgb_color" in kwargs:
            self._attr_color_mode = light.ColorMode.RGB
        self.async_write_ha_state()

    async def async_turn_off(self, **kwargs):
        self._attr_is_on = False
        self.async_write_ha_state()


async def check_api(hass, scene):
    """Use a disposable admin in this isolated instance only."""
    base = "http://127.0.0.1:18591"
    async with aiohttp.ClientSession() as client:
        async with client.get(base + "/advanced_scenes_static/panel.js") as response:
            assert response.status == 200
            assert "advanced-scenes-panel" in await response.text()
        user = await hass.auth.async_create_system_user("Smoke", group_ids=[GROUP_ID_ADMIN])
        token = hass.auth.async_create_access_token(
            await hass.auth.async_create_refresh_token(user)
        )
        async with client.ws_connect(base + "/api/websocket") as ws:
            assert (await ws.receive_json())["type"] == "auth_required"
            await ws.send_json({"type": "auth", "access_token": token})
            assert (await ws.receive_json())["type"] == "auth_ok"

            async def request(n, op, **values):
                await ws.send_json({"id": n, "type": "advanced_scenes/editor", "op": op, **values})
                msg = await ws.receive_json()
                assert msg["success"], msg
                return msg["result"]

            data = await request(1, "load")
            saved = await request(2, "save", library={**data["library"], "scenes": [scene]})
            assert saved["entities"][scene["id"]] == "scene.test_desk"
            run = await request(3, "run", scene=scene)
            assert run["dry_run"] and len(run["results"][0]["commands"]) == 3
            assert (await request(4, "activity"))[0] == run
            preview = await request(5, "run", scene=scene, dry_run=False)
            assert hass.states.is_state("light.test", "on")
            restored = await request(6, "restore", preview_id=preview["preview_id"])
            assert restored["results"][0]["status"] == "sent", restored
            assert hass.states.is_state("light.test", "off")


async def main():
    with tempfile.TemporaryDirectory() as tmp:
        with ZipFile(package()) as archive:
            archive.extractall(tmp)
        hass = HomeAssistant(tmp)
        loader.async_setup(hass)
        hass.config.skip_pip = True
        config = {
            "homeassistant": {
                "name": "Smoke",
                "country": "US",
                "latitude": 0,
                "longitude": 0,
                "elevation": 0,
                "unit_system": "metric",
                "time_zone": "UTC",
            },
            "http": {"server_host": "127.0.0.1", "server_port": 18591},
            "frontend": {},
            "light": [],
            "scene": [],
        }
        try:
            assert await bootstrap.async_from_config_dict(config, hass)
            await hass.async_start()
            result = await hass.config_entries.flow.async_init(
                "advanced_scenes", context={"source": "user"}, data={}
            )
            await hass.async_block_till_done()
            entry = result["result"]
            assert entry.state is ConfigEntryState.LOADED, entry.state
            assert entry.runtime_data.has_panel
            scene = {
                "id": "c" * 32,
                "name": "Test desk",
                "targets": [
                    {
                        "entity_id": "light.test",
                        "power": "on",
                        "brightness": 77,
                        "rgb_color": [255, 56, 14],
                    }
                ],
            }
            device = TestLight()
            await hass.data[light.DATA_COMPONENT].async_add_entities([device])
            commands = device.commands
            await check_api(hass, scene)
            assert len(commands) == 3
            commands.clear()
            await hass.services.async_call(
                "scene", "turn_on", {"entity_id": "scene.test_desk"}, blocking=True
            )
            assert len(commands) == 3 and commands[0] == {} and commands[1] == {"brightness": 77}, (
                commands
            )
            assert list(commands[2]["rgb_color"]) == [255, 56, 14], commands
            await hass.services.async_call(
                "advanced_scenes",
                "turn_on",
                {"entity_id": "light.test", "brightness_step": 10},
                blocking=True,
            )
            assert commands[-1] == {"brightness": 87}, commands
            await hass.services.async_call(
                "advanced_scenes",
                "turn_on",
                {
                    "entity_id": "light.test",
                    "color_temp_kelvin": 5076,
                    "force_color_temp_change": True,
                },
                blocking=True,
            )
            assert commands[-2:] == [{"color_temp_kelvin": 5000}, {"color_temp_kelvin": 5076}], (
                commands
            )
            before = len(commands)
            await hass.services.async_call(
                "advanced_scenes",
                "turn_on",
                {
                    "entity_id": "light.test",
                    "brightness": 5,
                    "rgb_color": [255, 0, 0],
                    "force_brightness_change": True,
                    "force_color_change": True,
                    "color_offset_degrees": 60,
                },
                blocking=True,
            )
            assert len(commands) == before + 4, commands
            assert commands[-4:-2] == [{"brightness": 10}, {"brightness": 5}], commands
            assert list(commands[-2]["rgb_color"]) == [255, 0, 255], commands
            assert list(commands[-1]["rgb_color"]) == [255, 0, 0], commands
            assert await hass.config_entries.async_reload(entry.entry_id)
            assert entry.runtime_data.has_panel
            assert hass.states.get("scene.test_desk")
            print("Core setup, panel, scene activation and reload passed")
        finally:
            await hass.async_stop(force=True)


if __name__ == "__main__":
    asyncio.run(main())
