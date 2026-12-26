"""Check public examples and visual editor descriptions against the code."""

import json
import re
from pathlib import Path

import pytest
import yaml
from homeassistant.helpers import selector
from pytest_homeassistant_custom_component.common import async_mock_service

from custom_components.advanced_scenes.const import DOMAIN
from custom_components.advanced_scenes.model import empty_library, merge_library

ROOT = Path(__file__).parents[1]
COMPONENT = ROOT / "custom_components" / DOMAIN


def test_documented_export():
    text = (ROOT / "docs/reference.md").read_text(encoding="utf-8")
    data = json.loads(text.split("```json")[1].split("```")[0])
    imported = merge_library(empty_library(), data)
    assert imported["scenes"][0]["targets"][0]["profile"] == imported["profiles"][0]["id"]


def test_action_labels_and_selectors():
    strings = json.loads((COMPONENT / "translations/en.json").read_text(encoding="utf-8"))
    services = yaml.safe_load((COMPONENT / "services.yaml").read_text(encoding="utf-8"))
    assert services.keys() == strings["services"].keys()
    for action, desc in services.items():
        assert desc["fields"].keys() == strings["services"][action]["fields"].keys()
        for field in desc["fields"].values():
            selector.validate_selector(field["selector"])


@pytest.mark.parametrize(
    "snippet",
    re.findall(r"```yaml\n(.*?)```", (ROOT / "README.md").read_text(encoding="utf-8"), re.S),
)
async def test_examples(hass, entry, snippet):
    example = yaml.safe_load(snippet)
    domain, service = example["action"].split(".")
    assert hass.services.has_service(domain, service)
    hass.services.async_services()[domain][service].schema({**example["target"], **example["data"]})


async def test_profile_on_direct_call(hass, entry):
    p = {
        "id": "b" * 32,
        "name": "Short delay",
        "settings": {"power_delay_ms": 10, "sequence": "combined"},
        "match": {"entity_id": "light.a"},
    }
    runtime = entry.runtime_data
    await runtime.save(dict(empty_library(), profiles=[p]))
    hass.states.async_set("light.a", "off")
    calls = async_mock_service(hass, "light", "turn_on")
    report = await hass.services.async_call(
        DOMAIN,
        "turn_on",
        {"entity_id": "light.a", "brightness": 70, "rgb_color": [16, 32, 64], "power_delay_ms": 0},
        blocking=True,
        return_response=True,
    )
    assert len(calls) == 2
    assert calls[1].data["brightness"] == 70
    assert calls[1].data["rgb_color"] == [16, 32, 64]
    assert report["results"][0]["profiles"] == ["Short delay"]
    assert report["results"][0]["commands"][1]["delay_ms"] == 0
