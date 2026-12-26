"""Strict schemas shared by storage, previews, migration and direct actions."""

import math
from copy import deepcopy
from uuid import uuid4

import probatio as vol
from homeassistant.helpers import config_validation as cv
from homeassistant.util import color

from .const import COLORS, DOMAINS, LEVELS

ID = vol.All(str, vol.Match(r"^[a-f0-9]{32}\Z"))
ICON = vol.All(str, vol.Match(r"^[a-zA-Z0-9_-]{1,40}:[a-zA-Z0-9_.-]{1,120}\Z"))
NAME = vol.All(str, str.strip, vol.Length(min=1, max=120))
OPTION = vol.Optional
REQUIRED = vol.Required


def number(low, high, integer=True):
    """Disallow bool, NaN, infinity and out-of-range service parameters."""

    def check(value):
        if (
            type(value) not in ((int,) if integer else (int, float))
            or not low <= value <= high
            or not math.isfinite(value)
        ):
            raise vol.Invalid(
                f"Expected {'integer' if integer else 'number'} between {low} and {high}"
            )
        return value

    return check


def target_id(value):
    """Only allow explicit single entity ids, never special service targets."""
    value = cv.entity_id(value)
    if value.split(".", 1)[0] not in DOMAINS:
        raise vol.Invalid(f"Unsupported entity: {value}")
    return value


def color_name(value):
    try:
        color.color_name_to_rgb(value)
    except ValueError as exc:
        raise vol.Invalid(f"Unknown color name: {value}") from exc
    return value


def vector(*limits):
    return vol.All(vol.Any(list, tuple), vol.ExactSequence(limits), list)


def unique(items):
    ids = [item["id"] for item in items]
    if len(ids) != len(set(ids)):
        raise vol.Invalid("Duplicate identifiers")
    return items


SETTINGS = {
    OPTION("power_delay_ms"): number(0, 10000),
    OPTION("step_delay_ms"): number(0, 10000),
    OPTION("sequence"): vol.In(("brightness_first", "color_first", "combined", "single")),
    OPTION("trust_attributes"): bool,
    OPTION("force_power"): bool,
    OPTION("repeats"): number(0, 3),
    OPTION("transition"): number(0, 6553, False),
    OPTION("transition_mode"): vol.In(("last", "each", "disabled")),
    OPTION("brightness_mode"): vol.In(("apply", "ignore")),
    OPTION("color_mode"): vol.In(("apply", "ignore", "rgb")),
    OPTION("force_brightness_change"): bool,
    OPTION("brightness_offset"): number(1, 127),
    OPTION("brightness_delay_ms"): number(0, 10000),
    OPTION("force_color_change"): bool,
    OPTION("color_offset_degrees"): number(1, 180, False),
    OPTION("color_delay_ms"): number(0, 10000),
    OPTION("force_color_temp_change"): bool,
    OPTION("color_temp_offset_mireds"): number(1, 100),
    OPTION("color_temp_delay_ms"): number(0, 10000),
}
BYTE = number(0, 255)
UNIT = number(0, 1, False)
ATTRIBUTES = {
    OPTION("brightness"): BYTE,
    OPTION("brightness_pct"): number(0, 100, False),
    OPTION("brightness_step"): number(-255, 255),
    OPTION("brightness_step_pct"): number(-100, 100, False),
    OPTION("color_temp_kelvin"): number(1000, 40000),
    OPTION("rgb_color"): vector(*([BYTE] * 3)),
    OPTION("rgbw_color"): vector(*([BYTE] * 4)),
    OPTION("rgbww_color"): vector(*([BYTE] * 5)),
    OPTION("xy_color"): vector(UNIT, UNIT),
    OPTION("hs_color"): vector(number(0, 360, False), number(0, 100, False)),
    OPTION("white"): number(1, 255),
    OPTION("color_name"): vol.All(NAME, color_name),
    OPTION("effect"): NAME,
}
OVERRIDES = {OPTION("profile"): ID, OPTION("settings"): SETTINGS}
ROW = vol.Schema(
    {
        REQUIRED("entity_id"): target_id,
        REQUIRED("power"): vol.In(("on", "off", "keep", "toggle")),
        **ATTRIBUTES,
        **OVERRIDES,
    }
)


def validate_row(raw):
    row = ROW(raw)
    if not row["entity_id"].startswith("light.") and (set(row) - {"entity_id", "power"}):
        raise vol.Invalid("Only lights accept attributes and overrides")
    for keys in (COLORS, LEVELS):
        if len(row.keys() & set(keys)) > 1:
            raise vol.Invalid(f"Choose only one of {', '.join(keys)}")
    if "white" in row and row.keys() & set(LEVELS):
        raise vol.Invalid("White includes a brightness level")
    return row


def scene_rows(rows):
    if len(set(row["entity_id"] for row in rows)) != len(rows):
        raise vol.Invalid("A target may appear only once per scene")
    for row in rows:
        if row["power"] == "toggle" or row.keys() & {"brightness_step", "brightness_step_pct"}:
            raise vol.Invalid("Toggle and steps are direct actions only")
    return rows


SCENE = vol.Schema(
    {
        REQUIRED("id"): ID,
        REQUIRED("name"): NAME,
        OPTION("icon"): ICON,
        REQUIRED("targets"): vol.All([validate_row], vol.Length(min=1, max=500), scene_rows),
        **OVERRIDES,
    }
)
PROFILE = vol.Schema(
    {
        REQUIRED("id"): ID,
        REQUIRED("name"): NAME,
        REQUIRED("settings"): SETTINGS,
        REQUIRED("match"): {
            OPTION(k): NAME
            for k in ("entity_id", "device_id", "manufacturer", "model", "integration")
        },
    }
)
LIBRARY = vol.Schema(
    {
        REQUIRED("version"): 1,
        REQUIRED("revision"): number(0, 2**53 - 1),
        REQUIRED("settings"): SETTINGS,
        REQUIRED("profiles"): vol.All([PROFILE], vol.Length(max=200), unique),
        REQUIRED("scenes"): vol.All([SCENE], vol.Length(max=500), unique),
    }
)


def empty_library():
    return {"version": 1, "revision": 0, "settings": {}, "scenes": [], "profiles": []}


def validate_links(scene, profiles):
    for item in [scene, *scene["targets"]]:
        if "profile" in item and item["profile"] not in profiles:
            raise vol.Invalid(f"Missing profile in {scene['name']}. Remove its assignments first.")
    return scene


def validate_library(data):
    lib = LIBRARY(data)
    if sum(len(scene["targets"]) for scene in lib["scenes"]) > 10000:
        raise vol.Invalid("Library exceeds 10,000 targets")
    profiles = {profile["id"] for profile in lib["profiles"]}
    for scene in lib["scenes"]:
        validate_links(scene, profiles)
    return lib


def merge_library(current, payload):
    """Stage a non-destructive import. Remap references, including id collisions."""
    incoming = validate_library(payload)
    result = deepcopy(current)
    mapped = {}
    for profile in incoming["profiles"]:
        if profile in current["profiles"]:
            mapped[profile["id"]] = profile["id"]
            continue
        new_id = uuid4().hex
        mapped[profile["id"]] = new_id
        result["profiles"].append({**profile, "id": new_id})
    for scene in incoming["scenes"]:
        scene["id"] = uuid4().hex
        scene["settings"] = {**incoming["settings"], **scene.get("settings", {})}
        for item in [scene, *scene["targets"]]:
            if "profile" in item:
                item["profile"] = mapped[item["profile"]]
        result["scenes"].append(scene)
    return validate_library(result)
