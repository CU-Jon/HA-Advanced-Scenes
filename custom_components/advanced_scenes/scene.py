"""Native scene platform with stable UUIDs and in-place updates."""

from homeassistant.components.scene import Scene
from homeassistant.helpers import entity_platform
from homeassistant.helpers import entity_registry as er

from .const import DOMAIN
from .engine import raise_failed
from .runtime import Entry, Runtime

PARALLEL_UPDATES = 0


async def async_setup_entry(hass, entry: Entry, async_add_entities):
    runtime = entry.runtime_data
    platform = entity_platform.async_get_current_platform()
    registry = er.async_get(hass)

    async def sync():
        by_id = {s["id"]: s for s in runtime.library["scenes"]}
        for item in er.async_entries_for_config_entry(registry, entry.entry_id):
            if item.platform == DOMAIN and item.unique_id not in by_id:
                registry.async_remove(item.entity_id)
        for uid in runtime.entities.keys() - by_id.keys():
            entity = runtime.entities.pop(uid)
            if entity.entity_id in platform.entities and not entity.registry_entry:
                await entity.async_remove(force_remove=True)
        new = []
        for uid, scene in by_id.items():
            if uid not in runtime.entities:
                runtime.entities[uid] = entity = AdvancedScene(runtime, scene)
                new.append(entity)
            elif (entity := runtime.entities[uid]).definition != scene:
                entity.definition = scene
                if entity.entity_id in platform.entities:
                    entity.async_write_ha_state()
        if new:
            await platform.async_add_entities(new)

    runtime.sync = sync
    await sync()


class AdvancedScene(Scene):
    """Record activations via Core's Scene base class."""

    _attr_should_poll = False

    def __init__(self, runtime: Runtime, definition: dict):
        self.runtime = runtime
        self.definition = definition
        self._attr_unique_id = definition["id"]

    @property
    def name(self):
        return self.definition["name"]

    @property
    def icon(self):
        return self.definition.get("icon", "mdi:palette-outline")

    @property
    def extra_state_attributes(self):
        return {"entity_id": [r["entity_id"] for r in self.definition["targets"]]}

    async def async_activate(self, **kwargs):
        overrides = {"transition": kwargs["transition"]} if "transition" in kwargs else {}
        report = await self.runtime.engine.run(
            self.runtime.library, self.definition, self._context, overrides=overrides
        )
        raise_failed(report)
