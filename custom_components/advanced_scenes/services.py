"""Actions for automations and scripts, available without the editor."""

import probatio as vol
from homeassistant.core import HomeAssistant, ServiceCall, SupportsResponse, callback
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.service import async_extract_entity_ids

from .const import DOMAIN
from .engine import raise_failed
from .model import ATTRIBUTES, ID, SETTINGS, validate_row
from .runtime import get_runtime

OPTIONS = {**SETTINGS, vol.Optional("profile"): ID, vol.Optional("dry_run", default=False): bool}
FIELDS = {"turn_on": ATTRIBUTES, "turn_off": {}, "toggle": ATTRIBUTES}
POWER = {"turn_on": "on", "turn_off": "off", "toggle": "toggle"}


async def handle(call: ServiceCall):
    runtime = get_runtime(call.hass)
    data = call.data
    if "exclude" in data or data.get("entity_id") == "all":
        raise ServiceValidationError(
            "Select explicit lights, devices, areas, floors or labels without exclusions"
        )
    ids = sorted(e for e in await async_extract_entity_ids(call) if e.startswith("light."))
    if not ids or len(ids) > 500:
        raise ServiceValidationError("Select between 1 and 500 lights")
    attrs = {k: v for k, v in data.items() if k in ATTRIBUTES}
    overrides = {k: v for k, v in data.items() if k in SETTINGS}
    try:
        row = validate_row({"entity_id": ids[0], "power": POWER[call.service], **attrs})
    except vol.Invalid as err:
        raise ServiceValidationError(str(err)) from err
    scene = {
        "name": f"Direct · {call.service}",
        "targets": [{**row, "entity_id": eid} for eid in ids],
    }
    if "profile" in data:
        if not any(p["id"] == data["profile"] for p in runtime.library["profiles"]):
            raise ServiceValidationError("Unknown profile ID")
        scene["profile"] = data["profile"]
    report = await runtime.engine.run(
        runtime.library, scene, call.context, dry=data["dry_run"], overrides=overrides
    )
    if call.return_response:
        return report
    if not data["dry_run"]:
        raise_failed(report)
    return None


@callback
def async_setup_services(hass: HomeAssistant):
    for name, fields in FIELDS.items():
        hass.services.async_register(
            DOMAIN,
            name,
            handle,
            schema=cv.make_entity_service_schema({**fields, **OPTIONS}),
            supports_response=SupportsResponse.OPTIONAL,
        )
