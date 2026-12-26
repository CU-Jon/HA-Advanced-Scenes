"""Create deterministic command plans without performing any I/O."""

import colorsys
from dataclasses import dataclass
from typing import Any

from homeassistant.components.light import LightEntityFeature
from homeassistant.util import color

from .const import COLORS, DEFAULTS, LEVELS

RGB_MODES = {"xy", "hs", "rgb", "rgbw", "rgbww"}


@dataclass(frozen=True)
class Step:
    """One blocking action, delayed relative to completion of its predecessor."""

    service: str
    data: dict[str, Any]
    delay_ms: int = 0


def resolve_settings(library, scene, row, metadata, overrides):
    """Broad matches first. More specific or later rules win per setting."""
    profiles = library["profiles"]
    settings = DEFAULTS | library["settings"]
    applied = []

    def apply(profile):
        settings.update(profile["settings"])
        applied.append(profile["name"])

    def priority(p):
        match = p["match"]
        return ("entity_id" in match, "device_id" in match, len(match))

    for profile in sorted(profiles, key=priority):
        match = profile["match"]
        if match and all(
            (metadata.get(k) or "").casefold() == v.casefold() for k, v in match.items()
        ):
            apply(profile)
    for layer in (scene, row):
        if "profile" in layer:
            apply(next(p for p in profiles if p["id"] == layer["profile"]))
        settings.update(layer.get("settings", {}))
    return settings | overrides, applied


def level_for(row, attrs, is_on):
    """Resolve steps at execution time, once, even when repeating commands."""
    for key in LEVELS:
        if key not in row:
            continue
        value = row[key]
        if key.endswith("_pct"):
            value = round(value * 255 / 100)
        if "step" in key:
            current = attrs.get("brightness") if is_on else 0
            if current is None:
                raise ValueError("Cannot step brightness without a current level")
            value += current
        return max(0, min(255, value))
    return None


def temperature_limits(attrs):
    """Use the same bounds for the intermediate and requested values."""
    return attrs.get("min_color_temp_kelvin") or 1000, attrs.get("max_color_temp_kelvin") or 40000


def intermediate_temperature(target: int, attrs, offset: int) -> int | None:
    """Find a distinct wire value, preferring a warmer white, within this light's range."""
    minimum, maximum = temperature_limits(attrs)
    to_mired = color.color_temperature_kelvin_to_mired
    final = to_mired(target)
    warmer = to_mired(minimum) - final
    cooler = final - to_mired(maximum)
    if warmer >= offset:
        intermediate = final + offset
    elif cooler >= offset:
        intermediate = final - offset
    elif warmer > 0 or cooler > 0:
        # A narrow range may still support a smaller change in one direction.
        intermediate = final + warmer if warmer >= cooler else final - cooler
    else:
        return None
    kelvin = color.color_temperature_mired_to_kelvin(intermediate)
    # A boundary may cut through a single mired's range of Kelvin values.
    kelvin = max(minimum, min(kelvin, maximum))
    return kelvin if to_mired(kelvin) != final else None


def paint_for(row, attrs, modes, settings, notes):
    """Filter unsupported modes and clamp temperature to physical limits."""
    key = next((k for k in COLORS if k in row), None)
    if key is None:
        return {}
    if settings["color_mode"] == "ignore":
        notes.append("Color disabled by settings")
        return {}
    value = row[key]
    if key == "color_name":
        key, value = "rgb_color", list(color.color_name_to_rgb(value))
    if settings["color_mode"] == "rgb":
        convert = {
            "hs_color": color.color_hs_to_RGB,
            "xy_color": color.color_xy_to_RGB,
            "rgbw_color": color.color_rgbw_to_rgb,
        }
        if key in convert:
            key, value = "rgb_color", list(convert[key](*value))
        elif key == "color_temp_kelvin":
            key, value = "rgb_color", [round(c) for c in color.color_temperature_to_rgb(value)]
        elif key == "rgbww_color":
            key, value = (
                "rgb_color",
                list(
                    color.color_rgbww_to_rgb(
                        *value,
                        attrs.get("min_color_temp_kelvin") or 2000,
                        attrs.get("max_color_temp_kelvin") or 6500,
                    )
                ),
            )
    allowed = {
        "white": {"white"},
        "color_temp_kelvin": {"color_temp", "rgbww"},
        "rgbw_color": {"rgbw"},
        "rgbww_color": {"rgbww"},
    }.get(key, RGB_MODES)
    if modes and not modes & allowed:
        notes.append(f"{key} unsupported")
        return {}
    if key == "color_temp_kelvin":
        original = value
        minimum, maximum = temperature_limits(attrs)
        value = max(minimum, min(value, maximum))
        if value != original:
            notes.append(f"Temperature limited to {value} K")
    return {key: value}


def intermediate_color(key, value, offset):
    """Rotate the hue only, retaining the input representation and white channels."""
    if key == "hs_color":
        hue, saturation = value
        if not saturation:
            return None
        return [round((hue - offset) % 360, 3) % 360, saturation]

    # XY needs an approximate conversion for the intermediate command only.
    xy = key == "xy_color"
    rgb = list(color.color_xy_to_RGB(*value)) if xy else list(value[:3])
    hue, saturation, intensity = colorsys.rgb_to_hsv(*(v / 255 for v in rgb))
    if not saturation:
        return None
    shifted = colorsys.hsv_to_rgb((hue - offset / 360) % 1, saturation, intensity)
    channels = [round(v * 255) for v in shifted]
    if channels == rgb:
        return None
    if xy:
        candidate = list(color.color_RGB_to_xy(*channels))
        return candidate if candidate != list(value) else None
    return channels + list(value[3:])


def adjustments_for(row, brightness, paint, attrs, settings, notes):
    """Map each forced field to its preliminary value and subsequent wait.

    Keep a key even when no distinct intermediate exists so the original
    command still bypasses trust_attributes for that field.
    """
    adjustments = {}
    if settings["force_brightness_change"] and settings["brightness_mode"] == "apply":
        # HA's white channel carries its own level instead of a brightness field.
        key = "white" if "white" in paint else "brightness"
        level = paint.get("white", brightness.get("brightness"))
        if level is not None:
            offset = settings["brightness_offset"]
            nearby = level - offset if level > offset else level + offset
            adjustments[key] = (nearby, settings["brightness_delay_ms"])
            notes.append(f"Force brightness change: {nearby} → {level}")

    if not paint or "white" in paint:
        return adjustments
    key, target = next(iter(paint.items()))
    if "color_temp_kelvin" in row:
        if not settings["force_color_temp_change"]:
            return adjustments
        if key != "color_temp_kelvin":
            notes.append("RGB conversion bypasses the native temperature change")
            return adjustments
        intermediate = intermediate_temperature(target, attrs, settings["color_temp_offset_mireds"])
        adjustments[key] = (intermediate, settings["color_temp_delay_ms"])
        if intermediate is None:
            notes.append("No distinct temperature within the light's range. Sending target only.")
        else:
            notes.append(f"Force color temperature change: {intermediate} K → {target} K")
    elif settings["force_color_change"]:
        intermediate = intermediate_color(key, target, settings["color_offset_degrees"])
        adjustments[key] = (intermediate, settings["color_delay_ms"])
        if intermediate is None:
            notes.append("No distinct hue at this saturation or precision. Sending target only.")
        else:
            notes.append(f"Force color change: {key} {intermediate} → {target}")
    return adjustments


def plan(row, state, settings, notes):
    """Calculate only the commands required for this particular leaf."""
    is_on = state.state == "on"
    power = row["power"]
    if power == "toggle":
        power = "off" if is_on else "on"
    if power == "keep" and not is_on:
        notes.append("Preserving power while off")
        return []
    if not row["entity_id"].startswith("light."):
        if power == "keep" or (power == state.state and not settings["force_power"]):
            return []
        return [Step("turn_" + power, {})]
    attrs = state.attributes
    modes = set(attrs.get("supported_color_modes") or []) - {"unknown"}
    transition = {}
    if settings["transition"] and settings["transition_mode"] != "disabled":
        if attrs.get("supported_features", 0) & LightEntityFeature.TRANSITION:
            transition = {"transition": settings["transition"]}
        else:
            notes.append("Transitions unsupported")
    level = None
    if power != "off" and row.keys() & set(LEVELS):
        if row.get("brightness") == 0 or row.get("brightness_pct") == 0:
            level = 0
        elif settings["brightness_mode"] == "ignore" or modes == {"onoff"}:
            notes.append("Brightness disabled or unsupported")
        else:
            level = level_for(row, attrs, is_on)
    if power == "off" or level == 0:
        if power == "keep":
            notes.append("Zero level would change power")
            return []
        return [Step("turn_off", transition)] if is_on or settings["force_power"] else []

    brightness = {"brightness": level} if level is not None else {}
    paint = paint_for(row, attrs, modes, settings, notes)
    adjustments = adjustments_for(row, brightness, paint, attrs, settings, notes)
    effect = {}
    if "effect" in row:
        if row["effect"] in (attrs.get("effect_list") or []):
            effect = {"effect": row["effect"]}
        else:
            notes.append("Effect unsupported")
    need_power = power == "on" and (not is_on or settings["force_power"])
    if settings["trust_attributes"] and not need_power:
        for part in (brightness, paint, effect):
            if part:
                k, v = next(iter(part.items()))
                if k in adjustments:
                    continue
                actual = attrs.get(k)
                if isinstance(actual, tuple):
                    actual = list(actual)
                if k in COLORS and attrs.get("color_mode") != (
                    "color_temp" if k == "color_temp_kelvin" else k.removesuffix("_color")
                ):
                    continue
                if actual == v:
                    notes.append(f"Trusted reported {k}")
                    part.clear()
    sequence = settings["sequence"]
    parts = [paint, brightness] if sequence == "color_first" else [brightness, paint]
    if sequence in ("combined", "single"):
        parts = [brightness | paint | effect]
    else:
        parts.append(effect)
    commands = [part for part in parts if part] * (settings["repeats"] + 1)
    if not commands:
        return [Step("turn_on", transition)] if need_power else []
    steps = []
    if need_power and sequence != "single":
        steps.append(Step("turn_on", {}))
    for i, data in enumerate(commands):
        delay = 0
        if steps:
            delay = settings["step_delay_ms"] if i else settings["power_delay_ms"]
        # Preserve the original call, including combined attributes and fade.
        for key, (intermediate, wait) in adjustments.items():
            if key in data and intermediate is not None:
                steps.append(Step("turn_on", {key: intermediate}, delay))
                delay = wait
        if i == len(commands) - 1 or settings["transition_mode"] == "each":
            data = data | transition
        steps.append(Step("turn_on", data, delay))
    return steps
