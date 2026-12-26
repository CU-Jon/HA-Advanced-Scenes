"""One versioned, atomically written library per installation."""

import asyncio
from typing import TYPE_CHECKING

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers.storage import Store

from .const import DOMAIN
from .engine import Engine
from .model import empty_library, validate_library

if TYPE_CHECKING:
    from .scene import AdvancedScene


class Runtime:
    def __init__(self, hass: HomeAssistant):
        self.hass = hass
        self.store = Store(hass, 1, DOMAIN, atomic_writes=True, private=True)
        self.engine = Engine(hass)
        self.previews = {}
        self.unloading = False
        self.library = empty_library()
        self.lock = asyncio.Lock()
        self.entities: dict[str, AdvancedScene] = {}
        self.sync = None
        self.has_panel = False

    async def load(self):
        data = await self.store.async_load()
        if data is not None:
            self.library = validate_library(data)

    async def save(self, payload):
        async with self.lock:
            if self.engine.closed or not self.sync:
                raise ServiceValidationError("Integration is unavailable")
            library = validate_library(payload)
            if library["revision"] != self.library["revision"]:
                raise ServiceValidationError(
                    "Another editor changed this library. Export your draft and reload before saving."
                )
            library["revision"] += 1
            await self.store.async_save(library)
            if await self.store.async_load() != library:
                raise ServiceValidationError(
                    "Could not verify library write. Check Home Assistant storage."
                )
            self.library = library
            await self.sync()


type Entry = ConfigEntry[Runtime]


def get_runtime(hass: HomeAssistant) -> Runtime:
    entries = hass.config_entries.async_entries(DOMAIN)
    if (
        entries
        and (runtime := getattr(entries[0], "runtime_data", None))
        and not runtime.engine.closed
        and not runtime.unloading
    ):
        return runtime
    raise ServiceValidationError("Set up Advanced Scenes first")
