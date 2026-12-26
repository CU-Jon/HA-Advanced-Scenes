# Development and distribution

## Architecture

Advanced Scenes is a single config-entry integration. It loads local definitions into `ConfigEntry.runtime_data`, registers actions once during integration setup, and forwards the scene platform. The sidebar is optional at runtime. There is no cloud control plane or external authentication.

- [Scene platform](../custom_components/advanced_scenes/scene.py) subclasses Core's [Scene](https://developers.home-assistant.io/docs/core/entity/scene/) and implements `async_activate`. Core owns `scene.turn_on`, the entity registry and last activation time. Each scene's UUID is its unique ID. Renames update the existing entity. Removing a scene also removes the associated registry entry.
- [Runtime](../custom_components/advanced_scenes/runtime.py) uses a private, atomic version 1 [Store](https://github.com/home-assistant/core/blob/2026.12.3/homeassistant/helpers/storage.py). Writes are serialized, schema-checked and read back before reconciliation. Stale revisions are rejected. Execution uses the library snapshot it started with. For breaking schema changes add an explicit migration, retain IDs and exercise older exports in tests.
- [Model](../custom_components/advanced_scenes/model.py), [planner](../custom_components/advanced_scenes/planner.py) and [engine](../custom_components/advanced_scenes/engine.py) separate validation, pure planning and asynchronous I/O. A shared queue protects individual devices. Authorization is checked before fan-out. Calls pass through the invoking HA context. No caller can specify arbitrary service names. [Service registration](https://developers.home-assistant.io/docs/core/integration-quality-scale/rules/action-setup/) uses HA target resolution and optional responses.
- [Capture](../custom_components/advanced_scenes/capture.py) reads the loaded [Core native scene implementation](https://github.com/home-assistant/core/blob/2026.12.3/homeassistant/components/homeassistant/scene.py). The public state only exposes membership. Copying the original desired states relies on the internal `scene_config.states` layout. Access is isolated here and read-only. Verify this adapter after Core changes. Saved imports have no runtime reference to the original.
- [Panel](../frontend/panel.ts) is a bundled Lit custom element using [panel_custom](https://www.home-assistant.io/integrations/panel_custom/) and the [HA frontend object](https://developers.home-assistant.io/docs/frontend/data/). The module contains no user data. The WebSocket command `advanced_scenes/editor` requires an authenticated administrator for every operation. It accepts `load`, `save`, `capture`, `native`, `import`, `run`, `restore` and `activity`. The editor defaults to dry run unless it explicitly requests live execution. Only a confirmed save persists staged changes. The panel and action labels are in English.
- [Live preview](../custom_components/advanced_scenes/preview.py) binds snapshots to one editor connection. The client receives a preview ID and sends it back with `restore`. WebSocket disconnect cleanup and the server timer share the same restore task.
- [Icon selection](../frontend/icon-picker.ts) uses the [Home Assistant icon picker](https://github.com/home-assistant/frontend/blob/dev/src/components/ha-icon-picker.ts) or the icon selector when registered. The fallback indexes names from `@mdi/svg` at build time, adds custom sets that expose `getIconList` and renders visible results with `ha-icon`.

## Local checks

Use Linux or WSL with Python 3.14 and Node.js 24. The repository includes the compiled panel and brand images for installation. Run the following from the repository root.

```sh
npm ci
npm run check
npm run build
npx playwright install --with-deps chromium
npm test
python3.14 -m venv .venv
. .venv/bin/activate
python -m pip install -r requirements-test.txt
ruff check custom_components scripts tests
ruff format --check custom_components scripts tests
python -m pytest -q
python scripts/package.py
```

On Windows the Playwright configuration uses installed Microsoft Edge. On Linux it uses Chromium. Browser tests drive the compiled panel with a simulated HA client on desktop and mobile. They cover editing, bulk controls, target replacement, preview confirmations, activation, duplication, deletion, profile and default settings and import review.

The pytest harness pins Core 2026.10.4. The Bluetooth dependency is fixed to Core's version for compatibility with the harness. Use a **separate** virtual environment for the newer Core smoke test.

```sh
python3.14 -m venv /tmp/advanced-scenes-smoke
/tmp/advanced-scenes-smoke/bin/python -m pip install -r requirements-smoke.txt
/tmp/advanced-scenes-smoke/bin/python scripts/smoke.py
```

The smoke test creates a temporary HA configuration and starts Core on `127.0.0.1:18591`. Keep that port free. It creates a disposable system user, requests the panel module, uses the authenticated editor WebSocket, verifies a dry run, runs a native scene and direct action against a recording LightEntity, and reloads the entry. It does not need access to a live HA instance or physical hardware.

## Releases

Keep `strings.json` and `translations/en.json` synchronized. Run `npm run format` and `ruff format custom_components scripts tests` before committing. Rebuild and include generated files.

Each push to `main`, including a merged pull request, publishes a [Marketplace release](https://contributors.home-assistant.io/marketplace/guides/releases/) after the Core, smoke, frontend, hassfest and Marketplace checks pass. Pull request checks, other branches, scheduled runs and manual checks cannot publish. Marketplace still uses the technical names `hacs.json` and `hacs/action`. The validator excludes repository description, topics and issue settings. Catalog submission is separate.

- **First release** uses the manifest version, initially `1.0.0`. The GitHub release tag matches the manifest exactly.
- **Patch releases** automatically increment the highest stable version already reserved by a tag or release. For example, a push after `1.0.0` publishes `1.0.1`. This applies to documentation-only pushes too.
- **Minor and major releases** use a higher `X.Y.Z` you set in `custom_components/advanced_scenes/manifest.json`. The version also keys the panel URL.
- **Release notes** come from `docs/releases/X.Y.Z.md` if present. Otherwise the action includes the push's commit subject and GitHub-generated notes.

The release job uses the built-in `GITHUB_TOKEN` with write access to contents. Allow GitHub Actions to push version commits to `main` and create tags. Automatic bumps commit only the manifest. The [token prevents recursive push runs](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/trigger-a-workflow). Pull the bot commit before pushing more local changes. If a newer push has already advanced `main`, the earlier run tags its own tested snapshot and leaves the newer branch tip alone.

Main runs queue in GitHub Actions. The release tag records its source commit. Re-run a failed release job to resume publication with the same version. The attached ZIP includes the `custom_components/advanced_scenes/` prefix for manual extraction. Marketplace installs the integration directory from the tagged repository.
