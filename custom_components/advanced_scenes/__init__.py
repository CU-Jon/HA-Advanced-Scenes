"""Advanced Scenes integration lifecycle."""

import asyncio
import logging
from pathlib import Path

from homeassistant.components import frontend, panel_custom
from homeassistant.components.http import StaticPathConfig
from homeassistant.const import Platform
from homeassistant.core import HomeAssistant
from homeassistant.helpers import config_validation as cv
from homeassistant.loader import async_get_integration

from . import websocket
from .const import DOMAIN, PANEL
from .runtime import Entry, Runtime
from .services import async_setup_services

CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)
PLATFORMS = [Platform.SCENE]
URL = "/advanced_scenes_static/panel.js"
_LOGGER = logging.getLogger(__name__)


async def async_setup(hass: HomeAssistant, config):
    async_setup_services(hass)
    websocket.register(hass)
    return True


async def _register_panel(hass):
    if "frontend" not in hass.config.components:
        return False
    if DOMAIN not in hass.data:
        await hass.http.async_register_static_paths(
            [StaticPathConfig(URL, str(Path(__file__).parent / "frontend" / "panel.js"), False)]
        )
        hass.data[DOMAIN] = True
    integration = await async_get_integration(hass, DOMAIN)
    await panel_custom.async_register_panel(
        hass,
        frontend_url_path=PANEL,
        webcomponent_name="advanced-scenes-panel",
        sidebar_title="Advanced Scenes",
        sidebar_icon="mdi:palette-outline",
        module_url=f"{URL}?v={integration.version}",
        require_admin=True,
        config_panel_domain=DOMAIN,
    )
    return True


async def async_setup_entry(hass: HomeAssistant, entry: Entry):
    entry.runtime_data = runtime = Runtime(hass)
    await runtime.load()
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    try:
        runtime.has_panel = await _register_panel(hass)
    except Exception:
        _LOGGER.exception("Could not register the Advanced Scenes editor")
    return True


async def async_unload_entry(hass: HomeAssistant, entry: Entry):
    runtime = entry.runtime_data
    async with runtime.lock:
        if not await hass.config_entries.async_unload_platforms(entry, PLATFORMS):
            return False
        runtime.unloading = True
        await asyncio.gather(*(p.restore() for p in runtime.previews.values()))
        await runtime.engine.close()
        if runtime.has_panel:
            frontend.async_remove_panel(hass, PANEL)
    return True
