"""Authenticated admin editor API. All writes use a revision-checked snapshot."""

import probatio as vol
from homeassistant.components import websocket_api
from homeassistant.core import callback
from homeassistant.exceptions import HomeAssistantError

from .capture import copy_states, import_native, native_scenes
from .const import DEFAULTS, DOMAIN, DOMAINS
from .engine import metadata_for
from .model import ID, SCENE, merge_library, target_id, validate_links
from .preview import Preview
from .runtime import get_runtime


def snapshot(runtime):
    hass = runtime.hass
    return {
        "library": runtime.library,
        "defaults": DEFAULTS,
        "domains": DOMAINS,
        "entities": {uid: e.entity_id for uid, e in runtime.entities.items()},
        "native": {eid: config.name for eid, config in native_scenes(hass).items()},
        "metadata": {eid: metadata_for(hass, eid) for eid in hass.states.async_entity_ids("light")},
    }


@websocket_api.websocket_command(
    {
        "type": f"{DOMAIN}/editor",
        vol.Required("op"): vol.In(
            ("load", "save", "capture", "native", "import", "run", "restore", "activity")
        ),
        vol.Optional("library"): dict,
        vol.Optional("scene"): dict,
        vol.Optional("dry_run", default=True): bool,
        vol.Optional("preview_id"): ID,
        vol.Optional("entity_id"): str,
        vol.Optional("targets"): vol.All([target_id], vol.Length(min=1, max=500)),
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def editor(hass, connection, msg):
    try:
        runtime = get_runtime(hass)
        match msg["op"]:
            case "load":
                result = snapshot(runtime)
            case "activity":
                result = list(runtime.engine.history)
            case "save":
                await runtime.save(msg["library"])
                result = snapshot(runtime)
            case "import":
                result = merge_library(runtime.library, msg["library"])
            case "capture":
                result = copy_states({eid: hass.states.get(eid) for eid in msg["targets"]})
            case "native":
                result = import_native(hass, msg["entity_id"])
            case "run":
                scene = validate_links(
                    SCENE(msg["scene"]), {p["id"] for p in runtime.library["profiles"]}
                )
                context = connection.context(msg)
                if msg["dry_run"]:
                    result = await runtime.engine.run(runtime.library, scene, context, dry=True)
                else:
                    result = await Preview(runtime, connection, context, scene).start()
            case "restore":
                preview = runtime.previews.get(connection)
                if not preview or preview.id != msg["preview_id"]:
                    raise HomeAssistantError(
                        "Preview already ended or disconnected. Check Activity for restoration details."
                    )
                result = await preview.restore()
    except (vol.Invalid, KeyError, HomeAssistantError) as err:
        connection.send_error(msg["id"], "invalid_request", str(err))
        return
    connection.send_result(msg["id"], result)


@callback
def register(hass):
    websocket_api.async_register_command(hass, editor)
