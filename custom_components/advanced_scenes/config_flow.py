"""Set up one local library per Home Assistant instance."""

import probatio as vol
from homeassistant.config_entries import ConfigFlow

from .const import DOMAIN


class AdvancedScenesConfigFlow(ConfigFlow, domain=DOMAIN):
    """Set up the scene library."""

    VERSION = 1

    async def async_step_user(self, user_input=None):
        """Show the installation confirmation."""
        self._async_abort_entries_match()
        if user_input is not None:
            return self.async_create_entry(title="Advanced Scenes", data={})
        return self.async_show_form(step_id="user", data_schema=vol.Schema({}))
