"""Anonymized config-entry diagnostics. No scene names, registry IDs or payloads."""

from collections import Counter

from .runtime import Entry


async def async_get_config_entry_diagnostics(hass, entry: Entry):
    runtime = entry.runtime_data
    return {
        "scene_count": len(runtime.library["scenes"]),
        "profile_count": len(runtime.library["profiles"]),
        "settings": runtime.library["settings"],
        "editor": runtime.has_panel,
        "runs": [
            {
                "dry_run": r["dry_run"],
                "duration_ms": r["duration_ms"],
                "outcomes": dict(Counter(d["status"] for d in r["results"])),
            }
            for r in runtime.engine.history
        ],
    }
