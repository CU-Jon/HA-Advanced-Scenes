import { LitElement, html, nothing } from "lit";
import { repeat } from "lit/directives/repeat.js";
import { styleMap } from "lit/directives/style-map.js";
import { styles } from "./styles";
import "./icon-picker";
import {
  type Scene,
  type Profile,
  type Library,
  type Settings,
  type Hass,
  type Target,
  type Layer,
  type Snapshot,
  type Run,
  id,
  formatColor,
  fields,
  label,
  names,
  colors,
  value,
  failures,
} from "./types";

const icon = (name: string) =>
  html`<ha-icon aria-hidden="true" .icon=${"mdi:" + name}></ha-icon>`;
const options = (
  choices: string[],
  selected: unknown,
  display: (s: string) => string = label,
) =>
  choices.map(
    (k) =>
      html`<option .value=${k} ?selected=${k === String(selected)}>
        ${display(k)}
      </option>`,
  );
const blank = (): Scene => ({ id: id(), name: "", targets: [] });
const matchKeys = [
  "manufacturer",
  "model",
  "integration",
  "device_id",
  "entity_id",
];
type Page = "Scenes" | "Profiles" | "Defaults" | "Activity";
type Modal = "add" | "import" | "report" | "merge" | "confirm";
class Panel extends LitElement {
  static styles = styles;
  private ha!: Hass;
  private data?: Snapshot;
  private page: Page = "Scenes";
  private scene?: Scene;
  private profile?: Profile;
  private defaults?: Settings;
  private selected = new Set<string>();
  private picked = new Set<string>();
  private replacing?: Target;
  private query = "";
  private filter = "";
  private modal?: Modal;
  private pending?: Library;
  private runs: Run[] = [];
  private report?: Run;
  private previewTimer?: number;
  private previewPath?: string;
  private onNavigation = () => {
    if (this.previewPath && location.pathname !== this.previewPath)
      this.onExit();
  };
  private leaving = false;
  private onExit = () => {
    this.leaving = true;
    if (this.report?.preview_id) this.close();
  };
  private busy = false;
  private error = "";
  private info = "";
  private confirmText = "";
  private confirmAction?: () => void;
  private dirty = false;
  private loaded = false;
  private unload = (e: BeforeUnloadEvent) => {
    if (this.dirty) {
      e.preventDefault();
      e.returnValue = true;
    }
  };
  connectedCallback() {
    super.connectedCallback();
    window.addEventListener("beforeunload", this.unload);
    window.addEventListener("pagehide", this.onExit);
    window.addEventListener("location-changed", this.onNavigation);
    window.addEventListener("popstate", this.onNavigation);
    this.leaving = false;
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    window.removeEventListener("beforeunload", this.unload);
    window.removeEventListener("pagehide", this.onExit);
    window.removeEventListener("location-changed", this.onNavigation);
    window.removeEventListener("popstate", this.onNavigation);
    this.onExit();
  }
  set hass(h: Hass) {
    const old = this.ha;
    this.ha = h;
    if (!this.loaded) {
      this.loaded = true;
      this.load();
    } else if (
      !old ||
      old.language !== h.language ||
      this.scene?.targets.some(
        (t) => old.states[t.entity_id] !== h.states[t.entity_id],
      )
    )
      this.requestUpdate();
  }
  get hass() {
    return this.ha;
  }
  private get lib() {
    return this.data!.library;
  }
  private ws<T>(op: string, args: Record<string, unknown> = {}) {
    return this.ha.callWS<T>({ type: "advanced_scenes/editor", op, ...args });
  }
  private async task(action: () => Promise<void>) {
    if (this.busy) return;
    this.info = this.error = "";
    this.busy = true;
    this.requestUpdate();
    try {
      await action();
    } catch (e: any) {
      this.error = e.message || String(e);
    } finally {
      this.busy = false;
      this.requestUpdate();
    }
  }
  private load() {
    return this.task(async () => {
      this.data = await this.ws<Snapshot>("load");
      this.reset();
      if (this.page === "Activity")
        this.runs = await this.ws<Run[]>("activity");
    });
  }
  private reset() {
    this.dirty = false;
    this.scene = undefined;
    this.profile = undefined;
    this.defaults = undefined;
    this.modal = undefined;
    this.filter = this.query = "";
    this.selected.clear();
    this.info = this.error = "";
    this.requestUpdate();
  }
  private change() {
    this.dirty = true;
    this.info = "";
    this.requestUpdate();
  }
  private show(modal: Modal) {
    this.modal = modal;
    this.error = "";
    this.requestUpdate();
    void this.updateComplete.then(() => {
      const el = this.shadowRoot?.querySelector("dialog");
      if (el && !el.open) el.showModal();
    });
  }
  private close() {
    this.modal = undefined;
    this.error = "";
    if (this.report?.preview_id) {
      void this.task(() => this.restore());
    }
    this.requestUpdate();
  }
  private async restore() {
    const preview_id = this.report!.preview_id;
    this.report = undefined;
    this.previewPath = undefined;
    window.clearTimeout(this.previewTimer);
    this.info = "Restoring previous states…";
    this.requestUpdate();
    const result = await this.ws<Run & { error?: string }>("restore", {
      preview_id,
    });
    if (result.error) throw Error(result.error);
    const failed = failures(result);
    const skipped = result.results.filter((d) => d.status === "skipped").length;
    const sent = result.results.length - failed - skipped;
    this.info = result.results.length
      ? `Preview ended. Restore commands sent to ${sent} ${sent === 1 ? "device" : "devices"}.${skipped ? " Skipped " + skipped + " with newer changes." : ""}`
      : "Preview ended. No devices needed restoration.";
    if (failed)
      this.error = `Preview ended. Could not restore ${failed} ${failed === 1 ? "device" : "devices"}. Check Activity for details.`;
  }
  private confirm(text: string, action: () => void) {
    this.confirmText = text;
    this.confirmAction = action;
    this.show("confirm");
  }
  private leave(action: () => void) {
    if (this.dirty) this.confirm("Discard your unsaved changes?", action);
    else action();
  }
  private go(page: Page) {
    this.leave(() => {
      this.reset();
      this.page = page;
      if (page === "Activity") this.load();
      if (page === "Defaults")
        this.defaults = structuredClone(this.lib.settings);
      this.scrollTop = 0;
    });
  }
  private edit(scene: Scene, copy = false) {
    this.reset();
    this.page = "Scenes";
    this.scene = structuredClone(scene);
    if (copy) {
      this.scene.id = id();
      this.scene.name += " copy";
      this.dirty = true;
    }
    if (this.scene.targets.length)
      this.selected.add(this.scene.targets[0].entity_id);
    this.scrollTop = 0;
  }
  private editProfile(p?: Profile) {
    this.reset();
    this.profile = p
      ? structuredClone(p)
      : { id: id(), name: "", match: {}, settings: {} };
    this.scrollTop = 0;
  }
  private save(lib: Library) {
    return this.task(async () => {
      this.data = await this.ws<Snapshot>("save", { library: lib });
      this.reset();
      if (this.page === "Defaults")
        this.defaults = structuredClone(this.lib.settings);
      this.info = "Changes saved";
      this.scrollTop = 0;
    });
  }
  private commit() {
    const lib = structuredClone(this.lib);
    const update = <T extends { id: string }>(list: T[], item: T) => {
      const i = list.findIndex((x) => x.id === item.id);
      if (i === -1) list.push(item);
      else list[i] = item;
    };
    if (this.scene) update(lib.scenes, this.scene);
    if (this.profile) update(lib.profiles, this.profile);
    if (this.defaults) lib.settings = this.defaults;
    this.save(lib);
  }
  private removeItem(item: Scene | Profile) {
    this.confirm("Delete “" + item.name + "”? This cannot be undone.", () => {
      const lib = structuredClone(this.lib);
      if ("targets" in item)
        lib.scenes = lib.scenes.filter((x) => x.id !== item.id);
      else lib.profiles = lib.profiles.filter((x) => x.id !== item.id);
      this.save(lib);
    });
  }
  private download(scene?: Scene) {
    const data = scene ? { ...this.lib, scenes: [scene] } : this.lib;
    const url = URL.createObjectURL(
      new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = (scene?.name || "advanced-scenes") + ".json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }
  private file(e: Event) {
    const file = (e.target as HTMLInputElement).files?.[0];
    if (!file) return;
    this.task(async () => {
      if (file.size > 8_000_000) throw Error("Choose a file under 8 MB.");
      this.pending = await this.ws<Library>("import", {
        library: JSON.parse(await file.text()),
      });
      this.show("merge");
    });
  }
  private native(eid: string) {
    this.task(async () => {
      const { warnings, ...scene } = await this.ws<
        Scene & { warnings: string[] }
      >("native", { entity_id: eid });
      this.edit(scene);
      this.dirty = true;
      this.info = [
        "Imported a draft. Check values before saving.",
        ...warnings,
      ].join(" ");
    });
  }
  private capture(targets: Target[]) {
    this.task(async () => {
      const result = await this.ws<{ targets: Target[]; warnings: string[] }>(
        "capture",
        { targets: targets.map((t) => t.entity_id) },
      );
      for (const row of result.targets) {
        const index = this.scene!.targets.findIndex(
          (t) => t.entity_id === row.entity_id,
        );
        const { settings, profile } = this.scene!.targets[index];
        this.scene!.targets[index] = {
          ...row,
          ...(settings && { settings }),
          ...(profile && { profile }),
        };
      }
      this.change();
      this.info = [
        "Captured " + result.targets.length + " states.",
        ...result.warnings,
      ].join(" ");
    });
  }
  private run(scene: Scene, dry_run: boolean) {
    this.task(async () => {
      this.leaving = false;
      this.previewPath = dry_run ? undefined : location.pathname;
      this.report = await this.ws<Run>("run", { scene, dry_run });
      if (this.report.preview_id) {
        if (this.leaving || !this.isConnected) return this.restore();
        this.previewTimer = window.setTimeout(
          () => this.close(),
          ((this.report.timeout ?? 300) - 1) * 1000,
        );
      }
      this.show("report");
    });
  }
  private activate(scene: Scene) {
    this.task(async () => {
      const entity = this.data!.entities[scene.id];
      if (
        !entity ||
        !this.ha.states[entity] ||
        this.ha.states[entity].state === "unavailable"
      )
        throw Error(
          "Scene unavailable. Check the entity registry and refresh.",
        );
      await this.ha.callService("scene", "turn_on", { entity_id: entity });
      this.info = scene.name + " activated";
    });
  }
  private btn(
    text: string,
    fn: () => unknown,
    ico = "",
    kind = "",
    disabled = false,
  ) {
    return html`<button
      class=${kind}
      @click=${fn}
      ?disabled=${disabled || this.busy}
    >
      ${ico ? icon(ico) : nothing}${text}
    </button>`;
  }
  private tool(title: string, ico: string, fn: () => void) {
    return html`<button
      class="tool"
      title=${title}
      aria-label=${title}
      @click=${fn}
      ?disabled=${this.busy}
    >
      ${icon(ico)}
    </button>`;
  }
  private name(eid: string) {
    return this.ha.states[eid]?.attributes.friendly_name || eid;
  }
  private state(eid: string) {
    return this.ha.states[eid]?.state || "missing";
  }
  private message() {
    return this.error || this.info
      ? html`<div role="alert" class="message ${this.error ? "error" : ""}">
          <span>${this.error || this.info}</span>${this.tool(
            "Dismiss",
            "close",
            () => {
              this.info = this.error = "";
              this.requestUpdate();
            },
          )}
        </div>`
      : nothing;
  }
  render() {
    return html`<header>
        <div class="bar">
          <ha-menu-button .hass=${this.ha}></ha-menu-button
          ><strong>Advanced Scenes</strong
          ><span class="grow"></span
          >${this.busy ? html`<progress aria-label="Working"></progress>` : this.tool("Refresh", "refresh", () => this.leave(() => this.load()))}
        </div>
        <nav>
          ${(["Scenes", "Profiles", "Defaults", "Activity"] as Page[]).map((p, i) => html`<button aria-current=${p === this.page ? "page" : "false"} ?disabled=${this.busy || !this.data} @click=${() => this.go(p)}>${icon(["palette-outline", "tune-variant", "cog-outline", "pulse"][i])}${p}</button>`)}
        </nav>
      </header>
      <main aria-busy=${this.busy} ?inert=${this.busy}>
        ${!this.modal ? this.message() : nothing}
        ${!this.data ? nothing : this.scene ? this.editor(this.scene) : this.profile ? this.profileEditor(this.profile) : this.page === "Scenes" ? this.scenes() : this.page === "Profiles" ? this.profiles() : this.page === "Defaults" ? this.global() : this.activity()}
      </main>
      ${this.modal ? this.dialog() : nothing}`;
  }
  private heading(title: string, desc: string, actions: unknown = nothing) {
    return html`<div class="heading">
      <div class="grow">
        <h1>${title}</h1>
        <p>${desc}</p>
      </div>
      <div class="actions">${actions}</div>
    </div>`;
  }
  private scenes() {
    const list = this.lib.scenes.filter((s) =>
      [s.name, ...s.targets.map((t) => t.entity_id)]
        .join(" ")
        .toLowerCase()
        .includes(this.filter.toLowerCase()),
    );
    return html`${this.heading("Scenes", "Manage independent scenes and activate them anywhere in Home Assistant.", html`${this.btn("Import", () => this.show("import"), "tray-arrow-down")}${this.btn("New scene", () => this.edit(blank()), "plus", "primary")}`)}
    ${
      !this.lib.scenes.length
        ? html`<section class="empty">
            <div class="art">${icon("palette-outline")}</div>
            <h2>Create your first scene</h2>
            <p>
              Start with a few devices, capture their current settings, or bring
              in an existing scene.
            </p>
            <div class="actions">
              ${this.btn("Start from scratch", () => this.edit(blank()), "plus", "primary")}${this.btn("Import scenes", () => this.show("import"), "tray-arrow-down")}
            </div>
          </section>`
        : html`<div class="line">
              <input
                class="search"
                type="search"
                placeholder="Find a scene or entity"
                aria-label="Search scenes"
                .value=${this.filter}
                @input=${(e: Event) => {
                  this.filter = value(e);
                  this.requestUpdate();
                }}
              /><span class="grow"></span
              >${this.btn("Export all", () => this.download(), "tray-arrow-up")}
            </div>
            <div class="grid">
              ${repeat(
                list,
                (s) => s.id,
                (s) =>
                  html`<section class="card">
                    <div class="stripe">
                      ${s.targets.slice(0, 12).map((t) => html`<i style=${styleMap({ background: formatColor(t) })}></i>`)}
                    </div>
                    <div class="line">
                      <span class="tile"
                        ><ha-icon
                          .icon=${s.icon || "mdi:palette-outline"}
                        ></ha-icon
                      ></span>
                      <div class="grow">
                        <h2>${s.name}</h2>
                        <small
                          >${this.data!.entities[s.id]} · ${s.targets.length}
                          targets</small
                        >
                      </div>
                      ${this.tool("Edit " + s.name, "pencil-outline", () => this.edit(s))}
                    </div>
                    <p>
                      ${s.targets
                        .slice(0, 3)
                        .map((t) => this.name(t.entity_id))
                        .join(
                          " · ",
                        )}${s.targets.length > 3 ? " +" + (s.targets.length - 3) : ""}
                    </p>
                    <div class="line bottom">
                      ${this.btn("Activate", () => this.activate(s), "play", "soft")}<span
                        class="grow"
                      ></span
                      >${this.tool("Dry run", "file-search-outline", () => this.run(s, true))}${this.tool("Duplicate", "content-copy", () => this.edit(s, true))}${this.tool("Export", "tray-arrow-up", () => this.download(s))}${this.tool("Delete", "delete-outline", () => this.removeItem(s))}
                    </div>
                  </section>`,
              )}
            </div>
            ${list.length ? "" : html`<p>No matching scenes.</p>`}`
    }`;
  }
  private settings(layer: Layer | Profile, global = false) {
    const settings = layer.settings ?? {};
    const set = (key: string, v: string, number = false) => {
      layer.settings ??= {};
      if (v === "") delete layer.settings[key];
      else
        layer.settings[key] = number
          ? Number(v)
          : v === "false"
            ? false
            : v === "true"
              ? true
              : v;
      this.change();
    };
    return html`<div class="settings">
      ${fields.map(([key, title, choices, hint]) => {
        const current = settings[key] ?? "";
        const def = global
          ? this.data!.defaults[key]
          : (this.lib.settings[key] ?? this.data!.defaults[key]);
        return html`<label
          ><span>${title}${hint ? html`<small>${hint}</small>` : nothing}</span>
          ${
            typeof choices === "number"
              ? html`<input
                  type="number"
                  min=${key === "color_temp_offset_mireds" ? 1 : 0}
                  max=${choices}
                  step=${key === "transition" ? 0.1 : 1}
                  .value=${String(current)}
                  placeholder=${global ? String(def) : "Inherit"}
                  @change=${(e: Event) => set(key, value(e), true)}
                />`
              : html`<select @change=${(e: Event) => set(key, value(e))}>
                  ${options(["", ...choices], current, (s) => (s ? label(s) : global ? "Default · " + label(def) : "Inherit"))}
                </select>`
          }</label
        >`;
      })}
    </div>`;
  }
  private assignment(layer: Layer) {
    return html`<label
      >Profile<select
        @change=${(e: Event) => {
          if (value(e)) layer.profile = value(e);
          else delete layer.profile;
          this.change();
        }}
      >
        ${options(["", ...this.lib.profiles.map((p) => p.id)], layer.profile || "", (v) => this.lib.profiles.find((p) => p.id === v)?.name || "Automatic")}
      </select></label
    >`;
  }
  private profiles() {
    return html`${this.heading("Compatibility profiles", "Match lights automatically or assign a profile in the scene editor.", html`${this.btn("Export all", () => this.download(), "tray-arrow-up")}${this.btn("New profile", () => this.editProfile(), "plus", "primary")}`)}
    ${
      !this.lib.profiles.length
        ? html`<section class="empty">
            <div class="art">${icon("tune-variant")}</div>
            <h2>Fine-tune a set of lights</h2>
            <p>
              Start with one manufacturer, model, integration, device or light.
              Leave all filters empty for manual assignment.
            </p>
          </section>`
        : html`<div class="grid">
            ${this.lib.profiles.map(
              (p) =>
                html`<section class="card">
                  <h2>${p.name}</h2>
                  <p>
                    ${
                      Object.entries(p.match)
                        .map(([k, v]) => label(k) + " · " + v)
                        .join(", ") || "Manual assignment"
                    }
                  </p>
                  <small>Profile ID</small><code>${p.id}</code>
                  <div class="bottom line">
                    ${this.btn("Edit", () => this.editProfile(p), "pencil-outline", "soft")}<span
                      class="grow"
                    ></span
                    >${this.tool("Delete", "delete-outline", () => this.removeItem(p))}
                  </div>
                </section>`,
            )}
          </div>`
    }`;
  }
  private profileEditor(p: Profile) {
    return html`${this.heading("Edit profile", "Every filled filter must match. Leave all filters blank for manual assignment.")}
      <section>
        <label
          >Profile name<input
            .value=${p.name}
            @input=${(e: Event) => {
              p.name = value(e);
              this.change();
            }}
        /></label>
        <h2>Automatic matching</h2>
        <div class="grid">
          ${matchKeys.map((k) => {
            const vals = [
              ...new Set(
                Object.values(this.data!.metadata)
                  .map((m) => m[k])
                  .filter(Boolean),
              ),
            ];
            return html`<label
              >${label(k)}<input
                list=${k}
                placeholder="Any"
                .value=${p.match[k] || ""}
                @input=${(e: Event) => {
                  if (value(e)) p.match[k] = value(e);
                  else delete p.match[k];
                  this.change();
                }}
              /><datalist id=${k}>
                ${vals.map((v) => html`<option .value=${v}></option>`)}
              </datalist></label
            >`;
          })}
        </div>
        <p>
          ${Object.keys(p.match).length ? Object.values(this.data!.metadata).filter((m) => Object.entries(p.match).every(([k, v]) => m[k]?.toLowerCase() === v.trim().toLowerCase())).length + " matching lights" : "Manual assignment only"}
        </p>
      </section>
      <section>
        <h2>Command settings</h2>
        ${this.settings(p)}
      </section>
      ${this.footer("Save profile", !p.name.trim())}`;
  }
  private global() {
    this.defaults ??= structuredClone(this.lib.settings);
    return html`${this.heading("Execution defaults", "Leave values blank to use built-in defaults. Profiles and scene settings can override each field.")}
      <section>${this.settings({ settings: this.defaults }, true)}</section>
      ${this.footer(
        "Save defaults",
        false,
        html`${this.btn(
          "Reset",
          () => {
            this.defaults = {};
            this.change();
          },
          "restore",
        )}`,
      )}`;
  }
  private footer(title: string, disabled: boolean, extra: unknown = nothing) {
    return html`<footer>
      ${extra}<span class="grow"></span
      >${this.btn("Cancel", () => this.go(this.page))}${this.btn(title, () => this.commit(), "check", "primary", disabled)}
    </footer>`;
  }

  private editor(s: Scene) {
    const selected = s.targets.filter((t) => this.selected.has(t.entity_id));
    const valid = !!s.name.trim() && !!s.targets.length;
    const saved = this.lib.scenes.some((x) => x.id === s.id);
    return html`${this.heading(saved ? "Edit scene" : "New scene", this.data!.entities[s.id] || "New targets start with power on. Other attributes are left untouched.", html`${this.btn("Export draft", () => this.download(s), "tray-arrow-up", "", !valid)}`)}
      <section class="identity">
        <label
          >Scene name<input
            placeholder="Evening reading"
            maxlength="120"
            .value=${s.name}
            @input=${(e: Event) => {
              s.name = value(e);
              this.change();
            }}
        /></label>
        <advanced-scenes-icon-picker
          .hass=${this.ha}
          .value=${s.icon || ""}
          @value-changed=${(e: CustomEvent<{ value: string }>) => {
            if (e.detail.value) s.icon = e.detail.value;
            else delete s.icon;
            this.change();
          }}
        ></advanced-scenes-icon-picker>
        ${this.assignment(s)}
        <details>
          <summary>Scene execution settings</summary>
          ${this.settings(s)}
        </details>
      </section>
      <div class="editor">
        <section>
          <div class="line">
            <h2 class="grow">Targets · ${s.targets.length}</h2>
            ${this.btn(
              "Add entities",
              () => {
                this.picked.clear();
                this.replacing = undefined;
                this.query = "";
                this.show("add");
              },
              "plus",
              "soft",
            )}
          </div>
          ${
            s.targets.length
              ? html`<div class="line">
                    <label class="check grow"
                      ><input
                        type="checkbox"
                        .checked=${s.targets.length === selected.length}
                        .indeterminate=${!!selected.length && selected.length < s.targets.length}
                        @change=${() => {
                          this.selected =
                            selected.length === s.targets.length
                              ? new Set()
                              : new Set(s.targets.map((t) => t.entity_id));
                          this.requestUpdate();
                        }}
                      />Select all</label
                    >${this.btn("Capture all", () => this.capture(s.targets), "camera-outline")}
                  </div>
                  <div class="scroll">
                    ${repeat(
                      s.targets,
                      (t) => t.entity_id,
                      (t) => {
                        const eid = t.entity_id;
                        const status = this.state(eid);
                        const key = colors.find((k) => t[k] != null);
                        return html`<div
                          class="target ${this.selected.has(eid) ? "active" : ""}"
                        >
                          <input
                            type="checkbox"
                            .checked=${this.selected.has(eid)}
                            aria-label=${"Select " + eid}
                            @change=${() => {
                              if (!this.selected.delete(eid))
                                this.selected.add(eid);
                              this.requestUpdate();
                            }}
                          />
                          <button
                            class="grow entity"
                            @click=${() => {
                              this.selected = new Set([eid]);
                              this.requestUpdate();
                            }}
                          >
                            <span
                              >${this.name(eid)}<small
                                >${eid} · ${status}</small
                              ></span
                            >
                            <small
                              >${label(t.power)}${t.power !== "off" ? [t.brightness != null ? Math.round((t.brightness * 100) / 255) + "%" : t.brightness_pct != null ? t.brightness_pct + "%" : "", key ? names[key] : ""].filter(Boolean).map((v) => " · " + v) : nothing}</small
                            ></button
                          ><i
                            class="dot"
                            style=${styleMap({ background: formatColor(t) })}
                          ></i>
                        </div>`;
                      },
                    )}
                  </div>`
              : html`<p>
                  Choose lights, groups and other on/off entities. Individual
                  targets take precedence over groups.
                </p>`
          }
        </section>
        <section>
          ${
            selected.length
              ? this.controls(selected)
              : html`<h2>Device controls</h2>
                  <p>
                    Select one target to edit its settings. Check multiple
                    targets to change them together.
                  </p>`
          }
        </section>
      </div>
      ${this.footer("Save scene", !valid, html`${this.btn("Dry run", () => this.run(s, true), "file-search-outline", "", !valid)}${this.btn("Live preview", () => this.confirm("Apply this draft to real devices? Closing the preview will restore their previous reported states. The preview ends automatically after five minutes.", () => this.run(s, false)), "play", "soft", !valid)}`)}`;
  }
  private controls(targets: Target[]) {
    const s = this.scene!;
    const first = targets[0];
    const lights = targets.filter((t) => t.entity_id.startsWith("light."));
    const common = (key: string, items = lights) =>
      items.every(
        (t) => JSON.stringify(t[key]) === JSON.stringify(items[0][key]),
      )
        ? items[0]?.[key]
        : null;
    const power = common("power", targets);
    const attrs = lights.map(
      (t) => this.ha.states[t.entity_id]?.attributes || {},
    );
    const modes = attrs.map((a) => (a.supported_color_modes || []) as string[]);
    const supports = (...keys: string[]) =>
      modes.every(
        (m) =>
          !m.length || m.includes("unknown") || m.some((v) => keys.includes(v)),
      );
    const bright = modes.every((m) => !m.includes("onoff"));
    const chroma = supports("rgb", "hs", "xy", "rgbw", "rgbww");
    const min = Math.max(
      1000,
      ...attrs.map((a) => a.min_color_temp_kelvin || 1000),
    );
    const max = Math.min(
      40000,
      ...attrs.map((a) => a.max_color_temp_kelvin || 40000),
    );
    const choices = colors.filter(
      (k) =>
        lights.some((t) => t[k] != null) ||
        (k === "color_temp_kelvin"
          ? supports("color_temp", "rgbww") && min <= max
          : ["rgbw_color", "rgbww_color", "white"].includes(k)
            ? supports(k.split("_")[0])
            : chroma),
    );
    const keys = lights.map((t) => colors.find((k) => t[k] != null) || "");
    const key = keys.every((k) => k === keys[0]) ? keys[0] : "mixed";
    const current = common(key);
    const patch = (
      data: Record<string, unknown>,
      remove: string[] = [],
      items = lights,
    ) => {
      for (const t of items) {
        for (const k of remove) delete t[k];
        Object.assign(t, data);
      }
      this.change();
    };
    const selectColor = (key: string) => {
      const start: Record<string, unknown> = {
        rgb_color: [255, 175, 90],
        color_temp_kelvin: Math.min(max, Math.max(min, 3000)),
        hs_color: [32, 85],
        xy_color: [0.4, 0.4],
        rgbw_color: [255, 120, 0, 0],
        rgbww_color: [255, 120, 0, 0, 0],
        color_name: "coral",
        white: 200,
      };
      patch(
        key ? { [key]: start[key] } : {},
        key === "white" ? [...colors, "brightness", "brightness_pct"] : colors,
      );
    };
    const level = common("brightness"),
      pct = common("brightness_pct");
    const same = level != null || pct != null;
    const amount =
      level != null ? Math.round((level * 100) / 255) : (pct ?? 75);
    const adjust = (e: Event) =>
      patch({ brightness_pct: Number(value(e)) }, ["brightness"]);
    const effects: string[] = (attrs[0]?.effect_list || []).filter(
      (x: string) => attrs.every((a) => a.effect_list?.includes(x)),
    );
    const effectsAvailable = [
      ...new Set([...effects, ...lights.map((t) => t.effect).filter(Boolean)]),
    ];
    return html`<div class="line">
        <h2 class="grow">
          ${targets.length === 1 ? this.name(first.entity_id) : targets.length + " selected"}
        </h2>
        ${
          targets.length === 1
            ? this.tool("Replace target", "swap-horizontal", () => {
                this.picked.clear();
                this.replacing = first;
                this.query = "";
                this.show("add");
              })
            : nothing
        }
        ${this.tool("Capture selected states", "camera-outline", () => this.capture(targets))}${this.tool(
          "Remove selected targets",
          "delete-outline",
          () => {
            s.targets = s.targets.filter((t) => !targets.includes(t));
            this.selected.clear();
            this.change();
          },
        )}
      </div>
      ${targets.length > 1 ? html`<p>Changes apply to the selection. Light controls apply only to lights.</p>` : html`<small>${first.entity_id} · ${this.state(first.entity_id)}</small>`}
      <label
        >Power<select
          @change=${(e: Event) => patch({ power: value(e) }, [], targets)}
        >
          ${power === null ? html`<option disabled selected>Mixed</option>` : nothing}${options(["on", "off", "keep"], power, (k) => (k === "keep" ? "Leave unchanged" : label(k)))}
        </select></label
      >
      ${power === "keep" ? html`<small>Attributes apply only if the device is already on.</small>` : nothing}
      ${
        lights.length && power !== "off"
          ? html`
              ${
                bright && !keys.includes("white")
                  ? html`<div class="control">
                      <label class="check"
                        ><input
                          type="checkbox"
                          .checked=${same}
                          .indeterminate=${!same && lights.some((t) => t.brightness != null || t.brightness_pct != null)}
                          @change=${() => patch(same ? {} : { brightness_pct: 75 }, ["brightness", "brightness_pct"])}
                        />Brightness ${same ? "· " + amount + "%" : ""}</label
                      >
                      ${same ? html`<div class="line"><input type="range" aria-label="Brightness percentage" min="0" max="100" .value=${String(amount)} @input=${adjust} /><input type="number" min="0" max="100" aria-label="Brightness value" .value=${String(amount)} @change=${adjust} /></div>` : null}
                    </div>`
                  : nothing
              }
              ${
                choices.length
                  ? html`<label
                      >Color<select
                        @change=${(e: Event) => selectColor(value(e))}
                      >
                        ${key === "mixed" ? html`<option disabled selected>Mixed</option>` : nothing}${options(["", ...choices], key, (k) => names[k] || "Leave unchanged")}
                      </select></label
                    >`
                  : nothing
              }
              ${
                key && key !== "mixed"
                  ? current == null
                    ? this.btn(
                        "Set common " + names[key],
                        () => selectColor(key),
                        "palette-outline",
                      )
                    : key === "white" || key === "color_temp_kelvin"
                      ? html`<div class="line">
                          <input
                            class=${key === "white" ? "" : "kelvin"}
                            type="range"
                            aria-label=${names[key]}
                            min=${key === "white" ? 1 : min}
                            max=${key === "white" ? 255 : max}
                            .value=${String(current)}
                            @input=${(e: Event) => patch({ [key]: Number(value(e)) })}
                          /><input
                            aria-label=${key === "white" ? "White level" : "Kelvin"}
                            type="number"
                            .value=${String(current)}
                            @change=${(e: Event) => patch({ [key]: Number(value(e)) })}
                          />
                        </div>`
                      : key === "color_name"
                        ? html`<input
                            aria-label="Color name"
                            .value=${current}
                            @input=${(e: Event) => patch({ [key]: value(e) })}
                          />`
                        : html`<div class="channels">
                            ${
                              key === "rgb_color"
                                ? html`<input
                                    type="color"
                                    aria-label="Pick color"
                                    .value=${"#" + current.map((n: number) => n.toString(16).padStart(2, "0")).join("")}
                                    @input=${(e: Event) =>
                                      patch({
                                        [key]: value(e)
                                          .slice(1)
                                          .match(/../g)!
                                          .map((n) => parseInt(n, 16)),
                                      })}
                                  />`
                                : nothing
                            }
                            ${current.map(
                              (n: number, i: number) =>
                                html`<label
                                  >${(key === "rgbww_color" ? ["R", "G", "B", "CW", "WW"] : key.split("_")[0].toUpperCase())[i]}<input
                                    type="number"
                                    min="0"
                                    max=${key === "xy_color" ? 1 : key === "hs_color" ? [360, 100][i] : 255}
                                    step=${key === "xy_color" ? 0.001 : 1}
                                    .value=${String(n)}
                                    @change=${(e: Event) => {
                                      const next = [...current];
                                      next[i] = Number(value(e));
                                      patch({ [key]: next });
                                    }}
                                /></label>`,
                            )}
                          </div>`
                  : nothing
              }
              ${
                effectsAvailable.length
                  ? html`<label
                      >Effect<select
                        @change=${(e: Event) => patch(value(e) ? { effect: value(e) } : {}, ["effect"])}
                      >
                        ${options(["", ...effectsAvailable], common("effect") || "", (k) => k || "Leave unchanged")}
                      </select></label
                    >`
                  : null
              }
            `
          : nothing
      }
      ${
        lights.length
          ? html`<details>
              <summary>Light execution settings</summary>
              ${
                targets.length === 1
                  ? html`${this.assignment(first)}${this.settings(first)}`
                  : html`<label
                      >Assign a shared profile<select
                        @change=${(e: Event) => patch(value(e) ? { profile: value(e) } : {}, ["profile"])}
                      >
                        ${common("profile") === null ? html`<option selected disabled>Mixed</option>` : nothing}${options(["", ...this.lib.profiles.map((p) => p.id)], common("profile") || "", (k) => this.lib.profiles.find((p) => p.id === k)?.name || "Automatic")}
                      </select></label
                    >`
              }
            </details>`
          : nothing
      }`;
  }
  private add() {
    const rows = [...this.picked].map((entity_id) => ({
      entity_id,
      power: "on" as const,
    }));
    if (this.replacing) this.replacing.entity_id = rows[0].entity_id;
    else this.scene!.targets.push(...rows);
    this.selected = new Set(this.picked);
    this.close();
    this.change();
  }
  private dialog() {
    const title = {
      add: this.replacing ? "Replace target" : "Add entities",
      import: "Import scenes",
      merge: "Review import",
      confirm: "Confirm",
      report: this.report?.dry_run ? "Dry run" : "Live preview",
    }[this.modal!];
    return html`<dialog
      aria-label=${title}
      @cancel=${(event: Event) => {
        event.preventDefault();
        this.close();
      }}
    >
      <div class="line">
        <h2 class="grow">${title}</h2>
        ${this.tool("Close", "close", () => this.close())}
      </div>
      ${this.message()}
      ${
        this.modal === "confirm"
          ? html`<p>${this.confirmText}</p>
              <div class="actions">
                ${this.btn("Cancel", () => this.close())}${this.btn(
                  "Continue",
                  () => {
                    this.close();
                    this.confirmAction?.();
                  },
                  "",
                  "primary",
                )}
              </div>`
          : this.modal === "report"
            ? html`${
                this.report?.preview_id
                  ? html`<div class="actions">
                      ${this.btn("End preview and restore", () => this.close(), "restore", "primary")}
                      <small
                        >Close or press Escape to restore previous states.
                        Preview ends automatically after five minutes.</small
                      >
                    </div>`
                  : nothing
              }${this.runDetails(this.report!)}`
            : this.modal === "merge"
              ? this.merge()
              : this.modal === "import"
                ? html`<label
                      >Advanced Scenes JSON<input
                        type="file"
                        accept=".json,application/json"
                        @change=${this.file}
                    /></label>
                    <h3>Copy a native scene</h3>
                    <p>
                      Open a draft without changing the original. Only supported
                      states and attributes are copied.
                    </p>
                    <div class="scroll">
                      ${Object.entries(this.data!.native).map(
                        ([eid, name]) =>
                          html`<button
                            class="entity"
                            @click=${() => this.native(eid)}
                          >
                            <span>${name}<small>${eid}</small></span
                            >${icon("chevron-right")}
                          </button>`,
                      )}${Object.keys(this.data!.native).length ? "" : "No loaded native scenes found."}
                    </div>`
                : this.picker()
      }
    </dialog>`;
  }
  private merge() {
    const additions = this.pending!.scenes.slice(this.lib.scenes.length);
    const profiles = this.pending!.profiles.slice(this.lib.profiles.length);
    return html`<p>
        Add ${additions.length} scenes and ${profiles.length} profiles. Existing
        scenes and global defaults are preserved. Imported matching profiles can
        affect existing lights.
      </p>
      <div class="scroll">
        ${additions.map(
          (s) =>
            html`<h3>${s.name}</h3>
              <p>
                ${s.targets.map((t) => t.entity_id + " · " + t.power + (this.ha.states[t.entity_id] ? "" : " (missing)")).join(", ")}
              </p>`,
        )}
        ${profiles.map(
          (p) =>
            html`<h3>${p.name}</h3>
              <code>${JSON.stringify(p.match)}</code
              ><code>${JSON.stringify(p.settings)}</code>`,
        )}
      </div>
      ${this.btn("Import copies", () => this.save(this.pending!), "tray-arrow-down", "primary")}`;
  }
  private picker() {
    const existing = new Set(this.scene!.targets.map((t) => t.entity_id));
    const matches = Object.keys(this.ha.states)
      .filter(
        (eid) =>
          this.data!.domains.includes(eid.split(".")[0]) &&
          (!this.replacing ||
            this.replacing.entity_id.split(".")[0] === eid.split(".")[0]) &&
          !existing.has(eid) &&
          (eid + " " + this.name(eid))
            .toLowerCase()
            .includes(this.query.toLowerCase()),
      )
      .sort();
    return html`${this.replacing ? html`<p>Choose another ${this.replacing.entity_id.split(".")[0]} for ${this.replacing.entity_id}. Its scene settings will carry over. Check support with a dry run.</p>` : nothing}<input
        autofocus
        aria-label="Search entities"
        type="search"
        placeholder="Search by name or entity ID"
        .value=${this.query}
        @input=${(e: Event) => {
          this.query = value(e);
          this.requestUpdate();
        }}
      />
      <div class="scroll picker">
        ${matches.slice(0, 200).map(
          (eid) =>
            html`<label class="check"
              ><input
                type=${this.replacing ? "radio" : "checkbox"}
                .checked=${this.picked.has(eid)}
                @change=${() => {
                  if (this.replacing) this.picked.clear();
                  if (!this.picked.delete(eid)) this.picked.add(eid);
                  this.requestUpdate();
                }}
              /><span class="grow">${this.name(eid)}<small>${eid}</small></span
              ><small>${this.state(eid)}</small></label
            >`,
        )}${matches.length > 200 ? "Showing 200 results. Narrow the search." : matches.length ? "" : "No matching entities."}
      </div>
      <div class="actions">
        ${this.btn(this.replacing ? "Replace" : "Add selected (" + this.picked.size + ")", () => this.add(), this.replacing ? "swap-horizontal" : "plus", "primary", !this.picked.size)}
      </div>`;
  }
  private activity() {
    return html`${this.heading(
      "Activity",
      "The last 30 runs since setup. Sent means Home Assistant completed the call. Physical output cannot be verified.",
      this.btn("Refresh activity", () => this.load(), "refresh"),
    )}
    ${
      this.runs.length
        ? this.runs.map(
            (r) =>
              html`<section>
                <details>
                  <summary>
                    ${r.name} · ${r.dry_run ? "Dry run" : "Live"} ·
                    ${r.results.length} devices · ${r.duration_ms} ms
                    ${failures(r) ? "· " + failures(r) + " failed" : ""}<small
                      >${new Date(r.started).toLocaleString()}</small
                    >
                  </summary>
                  ${this.runDetails(r)}
                </details>
              </section>`,
          )
        : html`<section class="empty">
            <h2>No activity yet</h2>
            <p>
              Run a scene, try a dry run, or call an Advanced Scenes action.
            </p>
          </section>`
    }`;
  }
  private runDetails(r: Run) {
    return html`<p>
        ${r.dry_run ? "No commands sent. Delays shown are planned waits." : "Commands were sent to real devices."}
        ${failures(r)} failed or unavailable.
      </p>
      ${r.results.map(
        (d) =>
          html`<details
            class="result"
            ?open=${r.results.length < 4 || !!d.error}
          >
            <summary>
              ${d.entity_id} · ${label(d.status)} · ${d.duration_ms} ms
            </summary>
            <small
              >From ${d.source} · Initially ${d.initial} · Queued ${d.queue_ms}
              ms</small
            >
            <p>
              ${d.profiles?.join(" → ") || "No profile"} ${d.notes.join(" · ")}
            </p>
            ${d.error ? html`<p class="error">${d.error}</p>` : nothing}
            <ol>
              ${d.commands.map((c) => html`<li><small>${c.delay_ms ? "Wait " + c.delay_ms + " ms · " : ""}${c.at_ms !== undefined ? "+" + c.at_ms + " ms · " + c.duration_ms + " ms call" : ""}</small><code>${d.entity_id.split(".")[0]}.${c.service} ${JSON.stringify(c.data)}</code></li>`)}
            </ol>
            ${
              d.settings
                ? html`<details>
                    <summary>Effective settings</summary>
                    <code>${JSON.stringify(d.settings, null, 2)}</code>
                  </details>`
                : nothing
            }
          </details>`,
      )}`;
  }
}
if (!customElements.get("advanced-scenes-panel"))
  customElements.define("advanced-scenes-panel", Panel);
