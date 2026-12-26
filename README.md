# Advanced Scenes

![Advanced Scenes icon](custom_components/advanced_scenes/brand/icon.png)

Advanced Scenes is a local Home Assistant custom integration for lights that need time between commands. It creates real `scene` entities, adds an administrator editor to the sidebar, and provides direct light actions for scripts and automations. The integration runs inside Core. Your browser can be closed during execution.

If a light is off and a scene requests 50% brightness and a warm white, the default plan is:

| Earliest time | Call | Data for that light |
| --- | --- | --- |
| 0 ms | `light.turn_on` | Power only |
| 200 ms | `light.turn_on` | `brightness: 128` |
| 400 ms | `light.turn_on` | `color_temp_kelvin: 2700` |

Each wait starts when the previous call completes. An already-on light skips the first call and wait. Missing attributes produce no extra calls or gaps. The integration reapplies requested brightness and color even when Home Assistant reports a match. This helps when a light reports success but looks wrong. **A completed action cannot prove physical output.** The 200 ms values are starting points for testing.

Requires **Home Assistant Core 2026.10.4 or newer**. The built panel and icons are included. No additional app, resource entry, API key or Node installation is needed.

<!-- ha-marketplace:exclude-start -->

## Install

### Marketplace (Home Assistant 2026.11 and later)

[![Install Advanced Scenes from the Home Assistant Marketplace](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=CU-Jon&repository=HA-Advanced-Scenes&category=integration)

1. Use the button above to open **Advanced Scenes** in your Marketplace. Connect GitHub and confirm **Add** if prompted.
2. Select **Install**. Follow any restart prompt, then confirm setup. You can also find it under **Settings → Devices & services → Add integration**.
3. Open **Advanced Scenes** in the sidebar as an administrator.

You can also open **Settings → Marketplace → Add from link**, enter `https://github.com/CU-Jon/HA-Advanced-Scenes`, and select **Add**. Choose **Integration** if asked for the type.

### Manual installation

1. Back up Home Assistant. Extract the `advanced-scenes-*.zip` asset from a [release](https://github.com/CU-Jon/HA-Advanced-Scenes/releases) into your configuration directory. For a source checkout, copy just [`custom_components/advanced_scenes`](custom_components/advanced_scenes) into `/config/custom_components/`. Check that `/config/custom_components/advanced_scenes/manifest.json` exists.
2. Restart Home Assistant.
3. Open **Settings → Devices & services → Add integration**. Search for **Advanced Scenes** and confirm setup.
4. Open **Advanced Scenes** from the sidebar as an administrator. Refresh your browser if the new item is missing.

<!-- ha-marketplace:exclude-end -->

## Upgrades

For upgrades, back up the library, update the integration files, restart Core and refresh open browser tabs. Use **Export all** before moving between installations. Keep an HA backup for identity-preserving restores.

## Make a scene

1. Select **New scene** and name it. Open **Icon** to browse or type part of a name such as `moon` or `floor lamp`. Clear the selection to use the default palette icon. Choose **Add entities** and search by friendly name or entity ID. Add lights, nested light groups, switches, fans, input booleans or humidifiers. Non-lights support power only.
2. Click a target to edit it, or check several for bulk changes. New targets request **On** without managing other attributes. Choose **Leave unchanged** for power to apply attributes only while a device is already on. **Off** suppresses attribute commands.
3. Enable brightness and select a color representation if needed. Leaving a field unmanaged omits it from the call. Choose **Capture all** or use the camera on the selection to replace requested states with current reports. This preserves profile assignments and execution overrides. For a group, capture reads its aggregate state. Select individual lights to preserve different member settings.
4. Use **Dry run** to inspect the plan. **Live preview** temporarily applies the draft after confirmation. Click **End preview and restore**, close the dialog or press Escape to return devices to their previous reported states. The draft stays open. Preview also ends on disconnect or after five minutes.
5. **Save scene** and use **Activate**. Edit, duplicate, export or delete from the scene card. Use the actual entity ID displayed there, especially after importing a scene whose original still exists.

Home Assistant owns activation timestamps, registry names and exposure. Add the scene to dashboards or expose it to a compatible assistant through normal HA settings. The editor requires an administrator. A user invoking a scene also needs access to its targets.

Restoration depends on the states Home Assistant can read and the commands devices accept. Check **Activity** if a device was skipped, became unavailable or failed to change back. See [Live preview behavior](docs/reference.md#live-preview) for details.

```yaml
action: scene.turn_on
target:
  entity_id: scene.evening_reading
data:
  transition: 1.5
```

## Control lights directly

Find **Advanced Scenes** in the automation or script action picker. Choose **Turn on lights**, **Turn off lights** or **Toggle lights**. Expand advanced fields for sequencing and pacing. These actions share the same profile rules, group expansion, queue and activity history as saved scenes.

```yaml
action: advanced_scenes.turn_on
target:
  entity_id:
    - light.bedside_left
    - light.bedside_right
data:
  brightness_pct: 40
  color_temp_kelvin: 2700
  power_delay_ms: 300
  step_delay_ms: 250
  sequence: brightness_first
```

Adjust each light by ten percentage points. Steps are converted to absolute values once per target so extra passes never compound the step.

```yaml
action: advanced_scenes.turn_on
target:
  area_id: living_room
data:
  brightness_step_pct: -10
```

Inspect a toggle without changing anything. In a script or automation, the optional response variable holds the same report shown under **Activity**.

```yaml
action: advanced_scenes.toggle
target:
  entity_id: light.desk
data:
  rgb_color: [245, 151, 74]
  dry_run: true
response_variable: desk_plan
```

## When a lamp stays white or misses a brightness change

Under **Profiles**, match the affected lights. Enable **Force color change** to send a nearby hue, wait 200 ms, then apply the requested color. Enable **Force brightness change** separately to send a nearby nonzero brightness before the requested level. Both options start disabled. Use **Dry run** to check which commands each lamp will receive.

This example uses the hue sequence that restored pink on a Govee H1741. The first hue is 330.236° and the final hue is 341.575°. Saturation stays fixed. It also demonstrates the optional brightness step, which sends 10 before 5 to avoid turning the lamp off.

```yaml
action: advanced_scenes.turn_on
target:
  entity_id: light.floor_lamp
data:
  brightness: 5
  hs_color: [341.575, 80.709]
  force_color_change: true
  color_offset_degrees: 11.339
  color_delay_ms: 200
  force_brightness_change: true
  brightness_offset: 5
  brightness_delay_ms: 200
  dry_run: true
```

Remove `dry_run` to send commands. The [execution reference](docs/reference.md#force-color-and-brightness-changes) covers supported color formats, delays and limits.

## When a lamp stays colored instead of turning white

Some lights remember their last white temperature while displaying a color. Asking for that same temperature again can leave the lamp colored even when Home Assistant reports success.

Under **Profiles**, match the affected lights, set **Color** to **Apply** and enable **Force color temperature change**. Save the profile and try **Dry run** on a scene that requests a temperature. For a target of 5076 K, a typical light receives 5000 K first, then 5076 K after 200 ms. This keeps the lamp in its native white mode for the final command, which can give brighter whites than RGB conversion.

The option is off by default. You can also use it for a single action.

```yaml
action: advanced_scenes.turn_on
target:
  entity_id: light.desk
data:
  color_temp_kelvin: 5076
  color_mode: apply
  force_color_temp_change: true
  color_temp_offset_mireds: 3
  color_temp_delay_ms: 200
```

## Migrate and back up

- **Import → Copy a native scene** reads the stored values of a loaded Home Assistant scene into an unsaved draft. Review warnings, dry-run and save. Unsupported targets are skipped. Only the attributes this integration manages are copied. Test the new entity and update your automations before removing the original. Vendor scenes with opaque device-side definitions cannot be copied.
- **Export** saves one scene with the library's defaults and profiles. **Export all** includes every scene. Files may contain private names, entity IDs, device IDs and profile rules. Share carefully.
- **Import → Advanced Scenes JSON** validates a versioned export and shows additions before saving. Imported scenes get fresh identities. Existing definitions and local defaults stay intact. Imported automatic profiles can affect existing lights. Check match rules and replace missing targets in the editor with the swap button. See [the reference](docs/reference.md) for precedence and import behavior.
- Data lives in Core's storage directory under `advanced_scenes`. Removing the integration entry retains the library so it can be recovered on reinstallation. Removing the entry can remove registry customizations. Delete scenes and profiles in the editor first if you want them gone. Avoid editing storage directly.

## Further reading

- [Action fields, profiles, transitions, concurrency and data format](docs/reference.md)
- [Troubleshooting and a physical-device test checklist](docs/troubleshooting.md)
- [Architecture, development, tests and release process](docs/development.md)

Distributed under the [MIT license](LICENSE). The bundled Lit code includes its own BSD license notice.
