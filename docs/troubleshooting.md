# Troubleshooting

## Start with one light

1. Create a scene targeting one individual light. Use **On**, 40% brightness and a supported color or temperature. Disable any extra passes for the baseline.
2. With the light off, run **Dry run**. Expand its row. Expect a bare power command, a 200 ms wait, brightness, another 200 ms wait and color. Dry runs do not sleep or contact the light.
3. Try **Live preview** when it is safe to change the devices. Watch the lamp, then close the preview to restore the prior reported state. Compare the preview and **Restore preview** entries in **Activity**. Use **Activate** to leave a saved scene in effect.
4. Save, then activate from a dashboard or Developer Tools with `scene.turn_on`. Run again while the light is already on. Check for both attribute calls even when reports look correct.
5. Repeat from off, then from on, using both color and white temperature where supported. Change only one setting per trial. Record device model, integration, firmware, starting state, desired result, command times and what you saw.
6. Add a second light, a nested light group and an explicit member override. Verify one timeline per leaf and that the explicit member wins. Exercise a direct adjustment during activation.
7. Restart Core. Check the scene's entity ID, dashboard, automation and assistant exposure. Verify imported scenes before retiring originals.

## Read the activity report

Click **Refresh activity** after an automation runs. Each run shows elapsed milliseconds, per-device initial state, source target, applicable profiles, queue time, command data and delays. Live rows also show when each call began and how long HA spent completing it. Effective settings are available at the bottom of each device result.

| Outcome | Meaning |
| --- | --- |
| Planned | Dry run only. Timing excludes actual waits and calls. |
| Sent | All requested calls returned successfully. Check the lamp for physical output. |
| Skipped | No applicable command remained. Look for a keep-power rule, trusted state or unsupported attribute. |
| Unavailable | Target missing or reporting a state other than on/off. |
| Error | Planning or a call failed. Check the message and last attempted command. Other devices continue. |

The last 30 runs stay in memory until reload or restart. Rejected input, permission failures and invalid group graphs fail before a run starts. Integration diagnostics downloaded through **Settings → Devices & services** contain counts, global settings and timings. The editor's detailed reports include entity names and may contain device error text. Redact personal details before sharing.

## Common symptoms

**The lamp stays white after a color scene.** If the light reports the right color while still showing white, enable **Force color change** for just that light. Start with a 10° hue offset and a 200 ms gap. For a repeatable check, switch from pink to white and back to the same pink. Verify the physical color. A successful Matter response only confirms that the device acknowledged the command.

**The lamp misses a brightness change.** Try **Force brightness change** separately. Start with a 5-level offset and 200 ms gap. Check the extra step in **Dry run**, especially for very dim scenes. If it adds a visible flash without improving reliability, disable it. Repeating the target and briefly changing the level are different tests.

**The lamp stays orange when returning to white.** This can happen on Govee H1741 Matter lamps when the requested white matches the previous white setting. Try a profile matching model `H1741` and integration `matter`. Choose **Brightness first**, **Color → Apply** and **Force color temperature change → Yes**. Ensure the scene requests a temperature in kelvin. For 5076 K, check **Activity** for 5000 K followed by 5076 K. Start with a 200 ms gap and increase it if the second command is missed. Test white → orange → the same white several times and check physical output. If you see RGB data, check for a scene or target override.

**Correct reported state, wrong physical output.** Leave **Trust reported values** off. Increase the delay after power in 100 ms increments, then change the interval between attributes. Try color first, disable fades, or test one extra pass. For a false power report, try **Always send power**. A repeated on command may itself reset some lights. Check whether another automation, bridge scene, effect or adaptive lighting controller is writing at the same time.

**Brightness changes when setting color.** Inspect the advertised color modes. Try RGB conversion, native white temperature or a different sequence. Some devices calculate brightness from color channels. Try **Combined** if separate attributes overwrite each other. Check HA's default light profiles too. A bare HA service call may still pick up a configured default.

**Unexpected power-on.** New targets default to On. Use **Leave unchanged** to adjust only already-on lights. A positive direct brightness step from off starts at zero. An unmanaged attribute means that Advanced Scenes omits that field. A device can still restore its own previous settings.

**Group looks wrong.** Inspect the expanded leaf list and source for each light. A direct target replaces the full group row. A group managed entirely on a bridge may hide its membership. Use individual light entities to ensure deduplication and device-specific matching. Remove circular references.

**Unavailable after migration.** Check entity IDs. Use the swap button on a single target to replace it with another entity of the same domain. Check manufacturer, integration platform and device ID rules. Missing or disabled registry devices may lack match metadata. A loaded native scene may contain attributes from unavailable devices. Inspect the draft and any warnings before saving.

**Scene name or entity ID differs.** Home Assistant may allocate a suffix when a name is taken. Renaming in Advanced Scenes preserves the registry identity. A user override in the registry takes precedence over the integration's display name. Check disabled entities too.

**Editor missing or out of date.** Use an administrator account, enable the standard frontend, restart after file changes and refresh the page. Check for a conflicting `advanced-scenes` panel and confirm the bundled `frontend/panel.js` file was copied. After a concurrent-edit error, export a scene draft, refresh, then reapply changes. Leaving the sidebar editor discards unsaved changes.

**No commands from a script.** Confirm the integration entry is loaded, the target resolves to lights and the caller has read and control access. Check the script trace for errors. Remove `dry_run: true` after inspection. When requesting a response variable, check each result status in the returned report. Response mode returns failures as data.

For an issue report include Core version, Advanced Scenes version, the smallest reproducible scene, a redacted Activity timeline and physical observations. Never include tokens, credentials or an entire HA configuration.
