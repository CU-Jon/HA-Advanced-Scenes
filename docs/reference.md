# Execution reference

## Compatibility profiles

Use **Profiles → New profile**. Values suggested in the filter inputs come from the live device and entity registries. Match any combination of manufacturer, model, integration platform (for example `matter`), device ID or entity ID. A filter is an exact, case-insensitive comparison. All filled filters must match the individual light after group expansion. An empty filter set means manual assignment only.

For a device that drops color, try a profile with **After power** set to 350 ms and **Between attributes** set to 300 ms. Leave **Trust reported values** off. Assign it to one light and compare repeated dry and live runs. Try an extra attribute pass only if a single pass is unreliable. Widen the match after testing. Use a model or manufacturer filter for portable rules. Device IDs belong to one installation.

Values are merged field by field, in this order. Later values take precedence.

1. Built-in defaults and **Defaults** overrides.
2. Matching automatic profiles. Broad rules run first, then rules with device ID, then rules with entity ID. Within each class additional filters take precedence. Ties use profile list order, last wins.
3. The scene's assigned profile, then scene execution overrides.
4. The winning target's assigned profile, then its execution overrides. A target can be an entire light group.
5. Explicit action settings, including a transition supplied to `scene.turn_on`. For direct actions, the supplied profile is applied after automatic matching and before action overrides.

An explicit assignment applies even if the profile's filters would not match. Empty settings inherit. Remove assignments before deleting a referenced profile. Activity shows applicable profile names and final settings per light.

| Field | Default | Behavior |
| --- | --- | --- |
| `sequence` | `brightness_first` | Separate brightness, color, then effect. `color_first` swaps the first two. `combined` sends all attributes together after separate power. `single` includes requested attributes in the first on command. |
| `power_delay_ms` | 200 | 0–10000 ms after separate power-on, only if more work remains. |
| `step_delay_ms` | 200 | 0–10000 ms between subsequent commands, including repeats. |
| `repeats` | 0 | 0–3 additional passes over the resolved attribute commands. No repeated bare power. |
| `force_power` | false | Reassert the requested power even if already reported. Does not change a keep-power target. |
| `trust_attributes` | false | Skip matching reported attributes when a power-on is unnecessary. Color also requires a matching active mode. |
| `brightness_mode` | `apply` | `ignore` omits brightness adjustments. |
| `color_mode` | `apply` | `ignore` omits color, or `rgb` converts supported inputs to RGB before calling Core. White-only channel stays separate. Conversions can be approximate. |
| `force_brightness_change` | false | Send a nearby nonzero level before each managed brightness or white-channel level. |
| `brightness_offset` | 5 | 1–127 whole levels on the 1–255 brightness scale. |
| `brightness_delay_ms` | 200 | 0–10000 ms after the intermediate level. |
| `force_color_change` | false | Send a nearby hue before a managed color. Temperature and dedicated white channels are independent. |
| `color_offset_degrees` | 10 | 1–180 degrees subtracted from the target hue, wrapping around the color wheel. Fractional offsets are supported. |
| `color_delay_ms` | 200 | 0–10000 ms after the intermediate hue. |
| `force_color_temp_change` | false | Send a nearby white before each requested temperature, even if the reported temperature matches. Requires `color_mode: apply`. |
| `color_temp_offset_mireds` | 3 | 1–100 mireds between the intermediate and requested whites, subject to device limits. |
| `color_temp_delay_ms` | 200 | 0–10000 ms after the intermediate white, before the requested temperature. |
| `transition` | 0 | 0–6553 seconds. Positive values request a fade when supported. Zero omits the transition field. |
| `transition_mode` | `last` | Apply a fade on the final attribute call, `each` attribute call, or `disabled`. Power-only changes can fade. An initial wake-up remains bare. |

Transitions are device requests. Delays start after a blocking HA call returns, which may be before a physical fade finishes. A long fade on each step can be interrupted by the next step. Some lights or native Home Assistant light profiles may change additional attributes implicitly. The engine controls the data sent to HA and cannot override downstream device behavior.

### Force color and brightness changes

These options are independent. Each forces the final command for its attribute even if `trust_attributes` is enabled and the reported value matches. They apply after capability checks and respect disabled or unmanaged attributes. Power-off and zero brightness never get an intermediate step.

- **Brightness** resolves percentages and relative steps once. The intermediate value is the resolved target minus the offset. When that would reach zero or below, the planner adds the offset instead. For example, 255 goes through 250 and 5 goes through 10 with the default offset. Large offsets can briefly make a dim lamp much brighter.
- **Color** rotates HS hue while keeping saturation fixed. RGB, named colors, RGBW and RGBWW use the RGB channels for the hue change and preserve any white channels. XY uses a temporary RGB conversion. The final color uses the original resolved values. If the color has no saturation or the offset rounds to the same color, the planner sends the target alone and records why. Temperature requests use the separate temperature option, even when RGB conversion is enabled.

Each extra command omits transitions. In **Brightness first** or **Color first**, each intermediate command is followed by its own delay and target. The usual between-attribute delay separates the pairs. In **Combined** and **Single**, any intermediate brightness comes first, followed by any intermediate hue or temperature, each with its own wait. The final command keeps the combined attributes and any applicable transition. Extra passes repeat the same sequence. Check **Activity** for the actual commands and timing.

### Force color temperature change

Some devices represent temperature in whole mireds (1,000,000 divided by kelvin, rounded down). Small kelvin changes can produce identical device commands. For example, 5076 K corresponds to 197 mireds. The default offset first sends 200 mireds (5000 K). The planner prefers a warmer white, reverses direction near the warm limit and reduces the offset if necessary. If the range allows only one mired value, it sends the requested temperature alone and records why in Activity.

The extra call carries only the intermediate temperature. Each pass keeps the usual delay before the pair and uses `color_temp_delay_ms` between them. Even in `single` and `combined`, the extra call comes first and the original command retains its attributes and transition. The setting overrides `trust_attributes` only for temperature. It adds no steps for power-off, RGB conversion, ignored color or unsupported temperature requests.

## Action data

`advanced_scenes.turn_on` and `advanced_scenes.toggle` support the settings above and the following fields. Toggle resolves power independently for every leaf. Attributes apply only on the on path. `advanced_scenes.turn_off` only needs transition, transition mode, forced power, profile or dry run. All three actions accept HA entity, device, area, floor and label targets. Select specific targets. Unbounded `all` and exclusion blocks are rejected. Non-light members of broad direct selections are filtered out.

| Input | Values |
| --- | --- |
| `profile` | 32-character ID displayed on the profile card |
| `dry_run` | Boolean, false by default. No calls or delays. |
| Brightness | One of `brightness` (0–255), `brightness_pct` (0–100), `brightness_step` (−255 to 255) or `brightness_step_pct` (−100 to 100). |
| Color | One of `rgb_color` (3 bytes), `rgbw_color` (4), `rgbww_color` (5), `hs_color` ([0–360, 0–100]), `xy_color` (two fractions from 0 to 1), `color_name`, `color_temp_kelvin` (1000–40000 K, limited to device bounds) or `white` (1–255, includes brightness). |
| `effect` | Exact advertised effect name. Devices can override earlier settings when entering an effect. |

A resolved brightness of zero requests off, unless power is held unchanged. Relative adjustments use zero for an off light. A powered light with unknown brightness cannot be stepped safely. Unsupported attributes are omitted with notes. If supported color modes are missing, the integration lets HA try the supplied representation. Use native RGBW or RGBWW on devices advertising those modes. In the visual editor enter arrays as lists, for example `[35, 80]` for HS.

Example of a fast profile override for an already reliable light:

```yaml
action: advanced_scenes.turn_on
target:
  entity_id: light.bookcase
data:
  sequence: single
  trust_attributes: true
  brightness_pct: 60
  hs_color: [28, 72]
  transition: 2
```

## Live preview

Live preview temporarily applies an unsaved draft. Each individual target is captured immediately before its first command, after group expansion and any queued work. A light group with different colors or power states therefore restores each member separately. Unavailable targets and targets needing no commands are left alone. A device whose snapshot fails validation is excluded from the preview.

Close the dialog, press Escape or choose **End preview and restore**. Leaving the panel, losing the WebSocket connection, reloading the integration or reaching the five-minute timeout also triggers restoration. The server keeps snapshots in memory and releases them after the restore attempt. A Core crash or restart can lose them. **Activate** and normal scene or action calls remain in effect.

Restoration replays the original power and, for lights that were on, reported brightness, active color representation and supported effect when available. It keeps the device's command timing and temperature workaround, disables fades and requests the captured values even when reports match. A light that was off returns to off. Its internal brightness or color memory may have changed. Hidden settings and effects without an explicit stop command cannot always be recovered.

Only one live preview can own a device at a time. A newer Advanced Scenes command takes precedence. Restoration also skips devices when Home Assistant identifies a later user or automation change. Changes without a recognizable context, including some physical controls, may be overwritten. **Activity** shows the restore attempt separately. A successful call cannot verify physical output.

## Concurrency and limits

Only light groups exposing `entity_id` or `group_entities` member lists can be expanded. Opaque bridge groups remain single targets. For overlaps, the shortest membership path wins and equal-depth ties go to the last listed target. The winning definition replaces the entire row, so unmanaged attributes stay unmanaged. Duplicate direct rows, cycles and excessive expansion are rejected before sending any commands.

Sequences run concurrently across up to 16 leaves. For each entity, live callers wait in FIFO order for the complete previous sequence. State is read again inside the lock. Dry runs use a current snapshot without waiting for the live queue. Coordination covers this integration only. External changes, different entity IDs for the same hardware and automations calling native light services can still interfere.

There is a 30-second timeout per service call. Failure stops only that leaf. Without an optional action response, live errors and unavailable targets raise a Home Assistant error after the other leaves finish. With a response, inspect `results` for individual failures. Reload cancels pending commands. Completed calls cannot be undone.

Maximums are 500 scenes, 200 profiles, 500 rows per scene, 10,000 stored rows total, 500 expanded leaves per run and 1,500 outstanding leaf tasks. Expansion is limited to 32 nested levels and 10,000 visits. Use smaller groups for interactive previews.

## Portable JSON version 1

This complete example can be imported with the JSON file picker. IDs are lowercase UUID hex strings. A scene row accepts `power` of `on`, `off` or `keep`. Steps and toggle are direct-only. Omit attributes to leave them unmanaged.

```json
{
  "version": 1,
  "revision": 0,
  "settings": {},
  "profiles": [
    {
      "id": "34b5aaf791cb43ad9c6519ade6d4153d",
      "name": "Slow wake",
      "match": {},
      "settings": {"power_delay_ms": 350}
    }
  ],
  "scenes": [
    {
      "id": "5931499969ce4b8285c7e20700af71fd",
      "name": "Reading",
      "icon": "mdi:book-open-page-variant",
      "targets": [
        {
          "entity_id": "light.reading",
          "power": "on",
          "profile": "34b5aaf791cb43ad9c6519ade6d4153d",
          "brightness_pct": 55,
          "color_temp_kelvin": 3000
        },
        {"entity_id": "switch.floor_lamp", "power": "off"}
      ]
    }
  ]
}
```

The editor accepts JSON files up to 8 MB. Import remaps scene and profile IDs, reuses identical profiles with the same ID and updates references. Source global overrides become explicit scene overrides to avoid replacing local defaults. This can change their precedence over automatic or assigned profiles. Review the dry run after migration. Use a Home Assistant backup for an exact restoration. Exported files contain no run history.
