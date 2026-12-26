"""Integration constants."""

DOMAIN = "advanced_scenes"
PANEL = "advanced-scenes"
DEFAULTS = {
    "power_delay_ms": 200,
    "step_delay_ms": 200,
    "sequence": "brightness_first",
    "trust_attributes": False,
    "force_power": False,
    "repeats": 0,
    "transition": 0,
    "transition_mode": "last",
    "brightness_mode": "apply",
    "color_mode": "apply",
    "force_brightness_change": False,
    "brightness_offset": 5,
    "brightness_delay_ms": 200,
    "force_color_change": False,
    "color_offset_degrees": 10,
    "color_delay_ms": 200,
    "force_color_temp_change": False,
    "color_temp_offset_mireds": 3,
    "color_temp_delay_ms": 200,
}
DOMAINS = ("light", "switch", "fan", "input_boolean", "humidifier")
COLORS = (
    "rgb_color",
    "hs_color",
    "xy_color",
    "color_temp_kelvin",
    "rgbw_color",
    "rgbww_color",
    "white",
    "color_name",
)
LEVELS = ("brightness", "brightness_pct", "brightness_step", "brightness_step_pct")
