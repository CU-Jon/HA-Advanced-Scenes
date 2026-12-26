"""Regression coverage for lights that remember white temperature while showing RGB."""

import probatio as vol
import pytest
from homeassistant.core import State
from homeassistant.util import color
from pytest_homeassistant_custom_component.common import async_mock_service

from custom_components.advanced_scenes.const import DEFAULTS, DOMAIN
from custom_components.advanced_scenes.model import empty_library, merge_library, validate_row
from custom_components.advanced_scenes.planner import Step, intermediate_temperature, plan

TEMP = "color_temp_kelvin"
ATTRS = {
    "min_color_temp_kelvin": 2202,
    "max_color_temp_kelvin": 6493,
    "supported_color_modes": ["color_temp", "hs", "xy"],
    "color_mode": "hs",
    "brightness": 63,
    "hs_color": (14.173, 100),
    "supported_features": 32,
}
TARGET = {"entity_id": "light.desk", "power": "on", TEMP: 5076}
FORCE = {"force_color_temp_change": True}
NEARBY = {TEMP: 5000}
FINAL = {TEMP: 5076}


def run_plan(row=TARGET, state="on", attrs=ATTRS, **options):
    notes = []
    steps = plan(row, State(row["entity_id"], state, attrs), DEFAULTS | FORCE | options, notes)
    return steps, notes


def test_h1741_brightness_then_native_white():
    row = TARGET | {"brightness": 255}
    steps, notes = run_plan(row, state="off", power_delay_ms=350, step_delay_ms=280)
    assert steps == [
        Step("turn_on", {}),
        Step("turn_on", {"brightness": 255}, 350),
        Step("turn_on", NEARBY, 280),
        Step("turn_on", FINAL, 200),
    ]
    assert "5000 K" in notes[0] and "5076 K" in notes[0]
    # Both initial remembered temperatures must end on a real change of wire value.
    assert [
        color.color_temperature_kelvin_to_mired(s.data[TEMP]) for s in steps if TEMP in s.data
    ] == [200, 197]
    assert run_plan(row, force_color_temp_change=False)[0] == [
        Step("turn_on", {"brightness": 255}),
        Step("turn_on", FINAL, 200),
    ]
    assert DEFAULTS["force_color_temp_change"] is False


def test_force_overrides_only_temperature_trust():
    reported = ATTRS | {"color_mode": "color_temp", TEMP: 5076}
    row = TARGET | {"brightness": 63, "power": "keep"}
    assert run_plan(row, attrs=reported, trust_attributes=True)[0] == [
        Step("turn_on", NEARBY),
        Step("turn_on", FINAL, 200),
    ]
    assert (
        run_plan(row, attrs=reported, trust_attributes=True, force_color_temp_change=False)[0] == []
    )


@pytest.mark.parametrize(
    ("target", "expected"), [(2202, 451), (6493, 157), (5076, 200), (4000, 253)]
)
def test_bounds_and_direction(target, expected):
    candidate = intermediate_temperature(target, ATTRS, 3)
    assert 2202 <= candidate <= 6493
    assert color.color_temperature_kelvin_to_mired(candidate) == expected


def test_clamp_before_offset_and_reduce_if_necessary():
    steps, _ = run_plan(TARGET | {TEMP: 1500})
    assert steps[-1].data == {TEMP: 2202}
    assert steps[0].data[TEMP] > 2202
    limits = ATTRS | {"min_color_temp_kelvin": 5050, "max_color_temp_kelvin": 5076}
    steps, _ = run_plan(TARGET | {TEMP: 5050}, attrs=limits)
    assert steps[0].data == {TEMP: 5076}
    assert steps[1].data == {TEMP: 5050}
    # A two-mired change would convert to 5102 K, just outside the range.
    limits["max_color_temp_kelvin"] = 5080
    steps, _ = run_plan(TARGET | {TEMP: 5050}, attrs=limits)
    assert steps[0].data == {TEMP: 5080}
    assert steps[1].data == {TEMP: 5050}
    # Both ends of this range quantize to the same mired value.
    limits.update(min_color_temp_kelvin=5052, max_color_temp_kelvin=5076)
    steps, notes = run_plan(attrs=limits)
    assert steps == [Step("turn_on", FINAL)]
    assert "No distinct" in notes[-1]


@pytest.mark.parametrize("sequence", ["single", "combined"])
def test_merged_final_command_and_no_fade_on_intermediate(sequence):
    steps, _ = run_plan(
        TARGET | {"brightness": 180},
        sequence=sequence,
        color_temp_delay_ms=0,
        transition_mode="each",
        transition=1.5,
    )
    assert steps == [
        Step("turn_on", NEARBY),
        Step("turn_on", {TEMP: 5076, "brightness": 180, "transition": 1.5}),
    ]


def test_color_first_repeats_keep_custom_gap():
    steps, _ = run_plan(
        TARGET | {"brightness": 255},
        sequence="color_first",
        repeats=1,
        color_temp_delay_ms=450,
        step_delay_ms=90,
        color_temp_offset_mireds=53,
    )
    assert [s.delay_ms for s in steps] == [0, 450, 90, 90, 450, 90]
    assert [s.data for s in steps] == [{TEMP: 4000}, FINAL, {"brightness": 255}] * 2


def test_no_intermediate_when_temperature_not_applied():
    assert run_plan(TARGET | {"power": "off"})[0] == [Step("turn_off", {})]
    assert run_plan(TARGET | {"power": "keep"}, state="off")[0] == []
    assert run_plan(TARGET | {"brightness": 0})[0] == [Step("turn_off", {})]
    assert run_plan(color_mode="ignore")[0] == []
    assert run_plan(attrs={"supported_color_modes": ["brightness"]})[0] == []
    steps, notes = run_plan(color_mode="rgb")
    assert len(steps) == 1 and "rgb_color" in steps[0].data
    assert "RGB conversion" in notes[0]
    rgb = {"rgb_color": [255, 66, 0]}
    assert run_plan({"entity_id": "light.desk", "power": "on", **rgb})[0] == [Step("turn_on", rgb)]


@pytest.mark.parametrize(
    ("key", "value"),
    [
        ("force_color_temp_change", "yes"),
        ("color_temp_offset_mireds", 0),
        ("color_temp_offset_mireds", 101),
        ("color_temp_offset_mireds", 2.5),
        ("color_temp_delay_ms", -1),
        ("color_temp_delay_ms", 10001),
    ],
)
def test_invalid_settings(key, value):
    with pytest.raises(vol.Invalid):
        validate_row(TARGET | {"settings": {key: value}})


async def test_scene_profile_and_direct_actions(hass, entry):
    library = empty_library()
    library["profiles"] = [
        {
            "id": "a" * 32,
            "name": "Native whites",
            "match": {"entity_id": "light.desk"},
            "settings": FORCE | {"color_temp_delay_ms": 0},
        }
    ]
    library["scenes"] = [{"id": "b" * 32, "name": "Daylight", "targets": [TARGET]}]
    await entry.runtime_data.save(merge_library(empty_library(), library))
    hass.states.async_set("light.desk", "on", ATTRS)
    calls = async_mock_service(hass, "light", "turn_on")
    await hass.services.async_call(
        "scene", "turn_on", {"entity_id": "scene.daylight"}, blocking=True
    )
    assert [c.data[TEMP] for c in calls] == [5000, 5076]
    data = {"entity_id": "light.desk", TEMP: 5076}
    report = await hass.services.async_call(
        DOMAIN,
        "turn_on",
        data | {"dry_run": True, "color_temp_offset_mireds": 53, "color_temp_delay_ms": 310},
        blocking=True,
        return_response=True,
    )
    assert report["results"][0]["commands"] == [
        {"service": "turn_on", "data": {TEMP: 4000}, "delay_ms": 0},
        {"service": "turn_on", "data": FINAL, "delay_ms": 310},
    ]
    assert len(calls) == 2
    await hass.services.async_call(
        DOMAIN, "turn_on", data | {"force_color_temp_change": False}, blocking=True
    )
    assert [c.data[TEMP] for c in calls] == [5000, 5076, 5076]
    hass.states.async_set("light.desk", "off", ATTRS)
    await hass.services.async_call(DOMAIN, "toggle", data | {"power_delay_ms": 0}, blocking=True)
    assert [c.data.get(TEMP) for c in calls[-3:]] == [None, 5000, 5076]
