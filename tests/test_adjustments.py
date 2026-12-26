"""Regression tests for independent hue and level changes on unreliable lights."""

import probatio as vol
import pytest
from homeassistant.core import State
from pytest_homeassistant_custom_component.common import async_mock_service

from custom_components.advanced_scenes.const import DEFAULTS, DOMAIN
from custom_components.advanced_scenes.model import empty_library, validate_row
from custom_components.advanced_scenes.planner import Step, plan

LIGHT = {"entity_id": "light.lamp", "power": "on"}
PINK = {"hs_color": [341.575, 80.709]}
LEVEL = {"brightness": 5}
BOTH = {"force_brightness_change": True, "force_color_change": True}
ATTRS = {
    "color_mode": "hs",
    "hs_color": tuple(PINK["hs_color"]),
    "brightness": 5,
    "supported_color_modes": ["color_temp", "hs", "xy"],
    "supported_features": 32,
}


def run(data, state="on", attrs=ATTRS, **options):
    notes = []
    steps = plan(LIGHT | data, State("light.lamp", state, attrs), DEFAULTS | BOTH | options, notes)
    return steps, notes


def test_white_lamp_already_reporting_pink():
    steps, notes = run(LEVEL | PINK, trust_attributes=True, color_offset_degrees=11.339)
    assert steps == [
        Step("turn_on", {"brightness": 10}),
        Step("turn_on", LEVEL, 200),
        Step("turn_on", {"hs_color": [330.236, 80.709]}, 200),
        Step("turn_on", PINK, 200),
    ]
    assert "10 → 5" in notes[0] and "330.236" in notes[1]
    assert run(LEVEL | PINK, trust_attributes=True, force_color_change=False)[0] == steps[:2]
    assert run(LEVEL | PINK, trust_attributes=True, force_brightness_change=False)[0] == [
        Step("turn_on", {"hs_color": [331.575, 80.709]}),
        Step("turn_on", PINK, 200),
    ]
    assert all(DEFAULTS[k] is False for k in BOTH)


@pytest.mark.parametrize(
    ("key", "target", "nearby"),
    [
        ("hs_color", [5, 80], [305, 80]),
        ("rgb_color", [120, 0, 0], [120, 0, 120]),
        ("color_name", "red", [255, 0, 255]),
        ("rgbw_color", [60, 0, 0, 37], [60, 0, 60, 37]),
        ("rgbww_color", [180, 0, 0, 12, 48], [180, 0, 180, 12, 48]),
    ],
)
def test_rotate_preserves_channels_and_original(key, target, nearby):
    steps, _ = run({key: target}, attrs={}, color_offset_degrees=60)
    if key == "color_name":
        key, target = "rgb_color", [255, 0, 0]
    assert steps == [Step("turn_on", {key: nearby}), Step("turn_on", {key: target}, 200)]


def test_xy_and_rgb_conversion():
    xy = {"xy_color": [0.595, 0.267]}
    steps, _ = run(xy)
    assert steps[0].data != xy and all(0 <= v <= 1 for v in steps[0].data["xy_color"])
    assert steps[1].data == xy
    steps, _ = run(PINK, color_mode="rgb")
    assert len(steps) == 2 and all("rgb_color" in s.data for s in steps)
    assert steps[0].data != steps[1].data


@pytest.mark.parametrize(
    "data",
    [
        {"hs_color": [341, 0]},
        {"rgb_color": [50] * 3},
        {"rgb_color": [0, 0, 0]},
        {"rgb_color": [1, 0, 0]},
        {"rgbw_color": [0, 0, 0, 255]},
    ],
)
def test_no_useless_hue_step(data):
    steps, notes = run(data, attrs={})
    assert steps == [Step("turn_on", data)]
    assert "No distinct hue" in notes[0]


def test_power_capabilities_and_filters():
    data = PINK | LEVEL
    assert run(data, state="off", power_delay_ms=350)[0][:2] == [
        Step("turn_on", {}),
        Step("turn_on", {"brightness": 10}, 350),
    ]
    assert run(data | {"power": "keep"}, state="off")[0] == []
    assert run(data | {"power": "off"})[0] == [Step("turn_off", {})]
    assert run(data | {"brightness": 0})[0] == [Step("turn_off", {})]
    assert run(data, brightness_mode="ignore", color_mode="ignore")[0] == []
    assert run(data, attrs={"supported_color_modes": ["onoff"]})[0] == []
    assert run({})[0] == []
    assert run({"white": 255}, attrs={"supported_color_modes": ["white"]})[0] == [
        Step("turn_on", {"white": 250}),
        Step("turn_on", {"white": 255}, 200),
    ]


def test_relative_repeats_and_order():
    steps, _ = run(
        {"brightness_step": 7, "hs_color": [0, 75]},
        sequence="color_first",
        repeats=1,
        step_delay_ms=50,
        brightness_offset=2,
        brightness_delay_ms=0,
        color_delay_ms=410,
    )
    assert [s.delay_ms for s in steps] == [0, 410, 50, 0, 50, 410, 50, 0]
    assert [s.data for s in steps] == [
        {"hs_color": [350, 75]},
        {"hs_color": [0, 75]},
        {"brightness": 10},
        {"brightness": 12},
    ] * 2


@pytest.mark.parametrize("sequence", ["single", "combined"])
def test_merged_target_retains_transition(sequence):
    steps, _ = run(
        PINK | LEVEL,
        sequence=sequence,
        brightness_delay_ms=150,
        color_delay_ms=275,
        transition_mode="each",
        transition=2,
    )
    assert steps == [
        Step("turn_on", {"brightness": 10}),
        Step("turn_on", {"hs_color": [331.575, 80.709]}, 150),
        Step("turn_on", PINK | LEVEL | {"transition": 2}, 275),
    ]


def test_temperature_is_independent():
    temp = {"color_temp_kelvin": 5076}
    assert run(temp)[0] == [Step("turn_on", temp)]
    assert len(run(temp, color_mode="rgb", force_color_temp_change=True)[0]) == 1
    steps, _ = run(
        temp | {"brightness_pct": 100},
        force_color_temp_change=True,
        color_temp_delay_ms=90,
        brightness_delay_ms=120,
        step_delay_ms=300,
    )
    assert steps == [
        Step("turn_on", {"brightness": 250}),
        Step("turn_on", {"brightness": 255}, 120),
        Step("turn_on", {"color_temp_kelvin": 5000}, 300),
        Step("turn_on", temp, 90),
    ]


@pytest.mark.parametrize("offset", [1, 5, 127])
def test_brightness_never_turns_off_or_overflows(offset):
    for level in range(1, 256):
        steps, _ = run({"brightness": level}, brightness_offset=offset)
        start, final = (step.data["brightness"] for step in steps)
        assert 1 <= start <= 255 and abs(start - final) == offset and final == level


@pytest.mark.parametrize(
    ("key", "bad"),
    [
        ("force_color_change", "yes"),
        ("force_brightness_change", 1),
        ("brightness_offset", 0),
        ("brightness_offset", 128),
        ("brightness_offset", 1.5),
        ("color_offset_degrees", 0),
        ("color_offset_degrees", 181),
        ("color_offset_degrees", float("nan")),
        ("color_delay_ms", -1),
        ("brightness_delay_ms", 10001),
    ],
)
def test_invalid_parameters(key, bad):
    with pytest.raises(vol.Invalid):
        validate_row(LIGHT | {"settings": {key: bad}})


async def test_profile_and_action_precedence(hass, entry):
    lib = empty_library()
    lib["profiles"] = [
        {
            "id": "d" * 32,
            "name": "Lamps",
            "match": {"entity_id": "light.lamp"},
            "settings": BOTH | {"brightness_delay_ms": 0, "color_delay_ms": 0, "step_delay_ms": 0},
        }
    ]
    lib["scenes"] = [{"id": "b" * 32, "name": "Pink", "targets": [LIGHT | PINK | LEVEL]}]
    await entry.runtime_data.save(lib)
    hass.states.async_set("light.lamp", "on", ATTRS)
    calls = async_mock_service(hass, "light", "turn_on")
    await hass.services.async_call("scene", "turn_on", {"entity_id": "scene.pink"}, blocking=True)
    assert len(calls) == 4
    assert calls[0].data["brightness"] == 10 and calls[2].data["hs_color"] == [331.575, 80.709]
    data = {"entity_id": "light.lamp", **PINK, **LEVEL}
    report = await hass.services.async_call(
        DOMAIN,
        "turn_on",
        data
        | {
            "color_offset_degrees": 11.339,
            "brightness_delay_ms": 20,
            "brightness_offset": 1,
            "color_delay_ms": 95,
            "dry_run": True,
        },
        blocking=True,
        return_response=True,
    )
    commands = report["results"][0]["commands"]
    assert [c["delay_ms"] for c in commands] == [0, 20, 0, 95]
    assert [c["data"] for c in commands] == [
        {"brightness": 4},
        LEVEL,
        {"hs_color": [330.236, 80.709]},
        PINK,
    ]
    assert len(calls) == 4
    hass.states.async_set("light.lamp", "off", ATTRS)
    await hass.services.async_call(
        DOMAIN,
        "toggle",
        data | {"power_delay_ms": 0, "force_color_change": False, "force_brightness_change": False},
        blocking=True,
    )
    assert [dict(c.data) for c in calls[4:]] == [
        {"entity_id": "light.lamp", **d} for d in ({}, LEVEL, PINK)
    ]
