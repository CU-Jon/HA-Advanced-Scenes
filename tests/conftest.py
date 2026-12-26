"""Use real HA registries, service bus and config entry lifecycle."""

import pytest
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.advanced_scenes.const import DOMAIN


@pytest.fixture(autouse=True)
def enable_integration(enable_custom_integrations):
    yield


@pytest.fixture
async def entry(hass):
    entry = MockConfigEntry(domain=DOMAIN, title="Advanced Scenes", data={})
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    yield entry
    await hass.config_entries.async_unload(entry.entry_id)
