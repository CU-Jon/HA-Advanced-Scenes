"""Copy state values, never retain references to native scenes or HA state objects."""

from uuid import uuid4

import probatio as vol
from homeassistant.components.homeassistant import scene as native
from homeassistant.exceptions import ServiceValidationError

from .const import COLORS, DOMAINS
from .model import ICON, validate_row

MODE_KEYS = {
    "color_temp": "color_temp_kelvin",
    "hs": "hs_color",
    "xy": "xy_color",
    "rgb": "rgb_color",
    "rgbw": "rgbw_color",
    "rgbww": "rgbww_color",
}


def native_scenes(hass):
    """Confine Core's internal native-scene layout to this read-only adapter."""
    platform = hass.data.get(getattr(native, "DATA_PLATFORM", "homeassistant_scene"))
    return {
        eid: entity.scene_config
        for eid, entity in getattr(platform, "entities", {}).items()
        if hasattr(getattr(entity, "scene_config", None), "states")
    }


def copy_states(states):
    """Choose the actual active color representation over derived attributes."""
    rows = []
    warnings = []
    for eid, state in states.items():
        if not state or state.state not in ("on", "off") or eid.split(".", 1)[0] not in DOMAINS:
            warnings.append(f"{eid}: unsupported, missing or unavailable")
            continue
        row = {"entity_id": eid, "power": state.state}
        attrs = state.attributes
        if eid.startswith("light.") and state.state == "on":
            if attrs.get("brightness") is not None:
                row["brightness"] = attrs["brightness"]
            elif attrs.get("brightness_pct") is not None:
                row["brightness_pct"] = attrs["brightness_pct"]
            key = MODE_KEYS.get(attrs.get("color_mode"))
            if attrs.get("color_mode") == "white" and row.get("brightness"):
                row["white"] = row.pop("brightness")
            elif key and attrs.get(key) is not None:
                row[key] = attrs[key]
            elif attrs.get("color_temp") and not attrs.get("color_temp_kelvin"):
                try:
                    row["color_temp_kelvin"] = round(1_000_000 / float(attrs["color_temp"]))
                except ValueError, ZeroDivisionError, TypeError, OverflowError:
                    warnings.append(f"{eid}: invalid legacy temperature")
            else:
                for k in ("color_temp_kelvin", "rgbww_color", "rgbw_color", *COLORS):
                    if attrs.get(k) is not None:
                        row[k] = attrs[k]
                        break
            if attrs.get("effect"):
                row["effect"] = attrs["effect"]
        if eid.startswith("light.") and attrs.get("transition") is not None:
            row["settings"] = {"transition": attrs["transition"]}
        try:
            rows.append(validate_row(row))
        except vol.Invalid as err:
            warnings.append(f"{eid}: {err}")
    if not rows:
        raise ServiceValidationError("No supported states to copy. " + " ".join(warnings[:5]))
    return {"targets": rows, "warnings": warnings}


def import_native(hass, eid):
    config = native_scenes(hass).get(eid)
    if not config:
        raise ServiceValidationError("Native scene no longer available")
    result = copy_states(config.states)
    result.update(id=uuid4().hex, name=config.name)
    if config.icon:
        try:
            result["icon"] = ICON(config.icon)
        except vol.Invalid:
            result["warnings"].append("Unsupported icon format. Select a new icon.")
    return result
