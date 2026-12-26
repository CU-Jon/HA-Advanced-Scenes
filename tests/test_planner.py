"""Verify state-dependent planning, policy precedence and portable data."""

import probatio as vol
import pytest
from homeassistant.core import State

from custom_components.advanced_scenes.capture import copy_states
from custom_components.advanced_scenes.const import DEFAULTS
from custom_components.advanced_scenes.model import (
    empty_library,
    merge_library,
    validate_library,
    validate_row,
)
from custom_components.advanced_scenes.planner import Step, plan, resolve_settings

ROW = {"entity_id": "light.a", "power": "on", "brightness": 110, "rgb_color": [10, 20, 30]}


def steps(row=ROW, state="off", attrs=None, **settings):
    return plan(row, State(row["entity_id"], state, attrs or {}), DEFAULTS | settings, [])


def test_defaults():
    assert steps() == [
        Step("turn_on", {}),
        Step("turn_on", {"brightness": 110}, 200),
        Step("turn_on", {"rgb_color": [10, 20, 30]}, 200),
    ]
    assert steps({"entity_id": "light.a", "power": "on"}) == [Step("turn_on", {})]
    assert steps({"entity_id": "light.a", "power": "on"}, "on") == []
    assert steps(dict(ROW, power="off"), "off") == []
    assert steps(dict(ROW, power="off"), "on") == [Step("turn_off", {})]
    assert steps(dict(ROW, power="keep")) == []
    assert len(steps(dict(ROW, power="keep"), "on")) == 2


def test_reported_attrs_untrusted_by_default():
    attrs = {"brightness": 110, "rgb_color": (10, 20, 30), "color_mode": "rgb"}
    assert len(steps(ROW, "on", attrs)) == 2
    assert steps(ROW, "on", attrs, trust_attributes=True) == []
    assert len(steps(ROW, "on", attrs, trust_attributes=True, force_power=True)) == 3
    assert len(steps(ROW, "on", dict(attrs, color_mode="color_temp"), trust_attributes=True)) == 1


def test_sequences_and_transitions():
    attrs = {"supported_features": 32}
    assert steps(attrs=attrs, sequence="single", transition=3) == [
        Step("turn_on", {"brightness": 110, "rgb_color": [10, 20, 30], "transition": 3})
    ]
    seq = steps(
        attrs=attrs,
        sequence="color_first",
        power_delay_ms=24,
        step_delay_ms=92,
        transition=1,
        repeats=1,
    )
    assert [s.delay_ms for s in seq] == [0, 24, 92, 92, 92]
    assert seq[1].data == {"rgb_color": [10, 20, 30]}
    assert seq[-1].data == {"brightness": 110, "transition": 1}
    assert steps(sequence="combined")[1].data == {"brightness": 110, "rgb_color": [10, 20, 30]}
    assert steps(
        {"entity_id": "light.a", "power": "on", "brightness": 40}, state="on", step_delay_ms=500
    ) == [Step("turn_on", {"brightness": 40})]


def test_modes_and_adjustments():
    assert steps(dict(ROW, brightness=0), attrs={"supported_color_modes": ["onoff"]}) == []
    assert steps(attrs={"supported_color_modes": ["onoff"]}) == [Step("turn_on", {})]
    assert steps(state="on", attrs={"supported_color_modes": ["brightness"]}) == [
        Step("turn_on", {"brightness": 110})
    ]
    assert steps(dict(ROW, brightness=0), "on") == [Step("turn_off", {})]
    row = {"entity_id": "light.a", "power": "on", "brightness_step_pct": -10}
    assert steps(row, "on", {"brightness": 20}) == [Step("turn_off", {})]
    assert steps(dict(row, brightness_step_pct=10), "on", {"brightness": 250}) == [
        Step("turn_on", {"brightness": 255})
    ]
    temp = {"entity_id": "light.a", "power": "on", "color_temp_kelvin": 1800}
    assert steps(temp, "on", {"min_color_temp_kelvin": 2300})[0].data == {"color_temp_kelvin": 2300}
    assert "rgb_color" in steps(temp, "on", color_mode="rgb")[0].data


@pytest.mark.parametrize(
    "key,value",
    [
        ("hs_color", [10, 50]),
        ("xy_color", [0.1, 0.2]),
        ("rgbw_color", [1, 2, 3, 4]),
        ("rgbww_color", [1, 2, 3, 4, 5]),
        ("color_name", "red"),
    ],
)
def test_color_conversion(key, value):
    row = validate_row({"entity_id": "light.a", "power": "on", key: value})
    rgb = steps(row, "on", color_mode="rgb")[0].data["rgb_color"]
    assert len(rgb) == 3
    assert all(0 <= v <= 255 for v in rgb)


@pytest.mark.parametrize(
    "bad",
    [
        {"entity_id": "scene.test"},
        {"entity_id": "light.a,light.b"},
        {"entity_id": "switch.a"},
        {"brightness": True},
        {"brightness": 256},
        {"brightness_pct": 50},
        {"rgb_color": [1, 2, -1]},
        {"rgb_color": [0, 0]},
        {"hs_color": [0, 22]},
        {"settings": {"transition": float("nan")}},
        {"settings": {"step_delay_ms": -1}},
        {"settings": {"sequence": "unknown"}},
        {"service": "lock.unlock"},
    ],
)
def test_reject_bad_data(bad):
    with pytest.raises(vol.Invalid):
        validate_row(ROW | bad)


def test_profile_order_and_portability():
    profile = {
        "id": "a" * 32,
        "name": "Brand",
        "match": {"manufacturer": "example"},
        "settings": {"power_delay_ms": 333},
    }
    specific = {
        "id": "b" * 32,
        "name": "Desk",
        "match": {"entity_id": "light.a"},
        "settings": {"power_delay_ms": 444},
    }
    scene = {"id": "c" * 32, "name": "Office", "targets": [ROW], "settings": {"step_delay_ms": 25}}
    lib = validate_library(dict(empty_library(), profiles=[specific, profile], scenes=[scene]))
    meta = {"entity_id": "light.a", "manufacturer": "Example"}
    settings, names = resolve_settings(lib, scene, ROW, meta, {})
    assert settings["power_delay_ms"] == 444 and settings["step_delay_ms"] == 25
    assert names == ["Brand", "Desk"]
    scene["profile"] = profile["id"]
    settings, _ = resolve_settings(
        lib, scene, dict(ROW, settings={"step_delay_ms": 66}), meta, {"step_delay_ms": 77}
    )
    assert settings["power_delay_ms"] == 333 and settings["step_delay_ms"] == 77
    lib["scenes"] = [scene]
    imported = merge_library(empty_library(), lib)
    assert imported["scenes"][0]["id"] != scene["id"]
    assert imported["scenes"][0]["profile"] == imported["profiles"][1]["id"] != profile["id"]
    with pytest.raises(vol.Invalid):
        validate_library(dict(lib, profiles=[]))


def test_capture_prefers_active_color():
    state = State(
        "light.a",
        "on",
        {
            "brightness": 88,
            "color_mode": "color_temp",
            "color_temp_kelvin": 3000,
            "rgb_color": [255, 180, 105],
        },
    )
    data = copy_states({"light.a": state, "switch.missing": None})
    assert data["targets"] == [
        {"entity_id": "light.a", "power": "on", "brightness": 88, "color_temp_kelvin": 3000}
    ]
    assert len(data["warnings"]) == 1
