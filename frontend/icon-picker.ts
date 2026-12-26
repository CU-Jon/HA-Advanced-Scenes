import { LitElement, html, css, nothing } from "lit";
import type { Hass } from "./types";

declare const MDI_NAMES: string;
const fallback = "mdi:palette-outline";
const height = 44;
type IconSet = { getIconList?: () => Promise<{ name: string }[]> };
let catalog: string[] | undefined;

// HA bundles its picker and selector lazily. Keep the chosen control stable
// while the user types, even if another panel finishes loading in the meantime.
class SceneIconPicker extends LitElement {
  static properties = { value: {}, hass: { attribute: false } };
  value = "";
  hass!: Hass;
  private native = !!customElements.get("ha-icon-picker");
  private selector = !!customElements.get("ha-selector");
  private icons: string[] = [];
  private filtered: string[] = [];
  private query = "";
  private open = false;
  private active = 0;
  private first = 0;

  private select(icon: string) {
    this.open = false;
    this.value = icon;
    this.dispatchEvent(
      new CustomEvent("value-changed", { detail: { value: icon } }),
    );
    this.requestUpdate();
  }
  private nativeChange(event: CustomEvent<{ value?: string }>) {
    event.stopPropagation();
    this.select(event.detail.value || "");
  }
  private async loadCustom() {
    const sets =
      (window as Window & { customIcons?: Record<string, IconSet> })
        .customIcons || {};
    const extra = await Promise.allSettled(
      Object.entries(sets).map(async ([prefix, set]) =>
        ((await set.getIconList?.()) || []).map(
          ({ name }) => prefix + ":" + name,
        ),
      ),
    );
    const names = extra.flatMap((r) =>
      r.status === "fulfilled" ? r.value : [],
    );
    if (names.length) {
      this.icons = [...this.icons, ...names].sort();
      this.filter(this.query);
    }
  }
  private begin() {
    if (this.open) return;
    if (!this.icons.length) {
      catalog ??= MDI_NAMES.split(" ").map((name) => "mdi:" + name);
      this.icons = catalog;
      void this.loadCustom();
    }
    this.open = true;
    this.filter("");
  }
  private filter(query: string) {
    this.query = query;
    const term = query.toLowerCase().trim();
    this.filtered = this.icons;
    if (term) {
      const words = term.split(/\s+/);
      const exact: string[] = [],
        prefix: string[] = [],
        other: string[] = [];
      for (const name of this.icons) {
        const full = name.toLowerCase();
        if (!words.every((word) => full.includes(word))) continue;
        const short = full.slice(full.indexOf(":") + 1);
        if (short === term || full === term) exact.push(name);
        else if (short.startsWith(term)) prefix.push(name);
        else other.push(name);
      }
      this.filtered = [...exact, ...prefix, ...other];
      // Icon sets may provide artwork without advertising their names.
      if (
        !exact.length &&
        /^[a-zA-Z0-9_-]{1,40}:[a-zA-Z0-9_.-]{1,120}$/.test(query)
      )
        this.filtered.push(query);
    }
    this.active = 0;
    this.first = 0;
    if (this.list) this.list.scrollTop = 0;
    this.requestUpdate();
  }
  private get list() {
    return this.shadowRoot?.querySelector<HTMLElement>("#icons");
  }
  private onScroll() {
    this.first = Math.max(0, Math.floor(this.list!.scrollTop / height) - 3);
    this.requestUpdate();
  }
  private key(event: KeyboardEvent) {
    if (event.isComposing) return;
    if (event.key === "Escape" && this.open) {
      event.preventDefault();
      event.stopPropagation();
      this.open = false;
      this.requestUpdate();
    } else if (event.key === "Enter" && this.open) {
      event.preventDefault();
      if (this.filtered[this.active]) this.select(this.filtered[this.active]);
    } else if (
      ["ArrowDown", "ArrowUp", "PageUp", "PageDown"].includes(event.key)
    ) {
      event.preventDefault();
      if (!this.open) {
        this.begin();
        return;
      }
      const by =
        (event.key.endsWith("Down") ? 1 : -1) *
        (event.key.startsWith("Page") ? 5 : 1);
      this.active = Math.max(
        0,
        Math.min(this.filtered.length - 1, this.active + by),
      );
      const list = this.list!;
      const y = this.active * height;
      if (y < list.scrollTop) list.scrollTop = y;
      else if (y + height > list.scrollTop + list.clientHeight)
        list.scrollTop = y + height - list.clientHeight;
      this.onScroll();
    }
  }
  render() {
    if (this.native)
      return html`<ha-icon-picker
        label="Icon"
        .hass=${this.hass}
        .value=${this.value}
        placeholder=${fallback}
        @value-changed=${this.nativeChange}
      ></ha-icon-picker>`;
    if (this.selector)
      return html`<ha-selector
        label="Icon"
        .hass=${this.hass}
        .value=${this.value}
        .selector=${{ icon: { placeholder: fallback } }}
        @value-changed=${this.nativeChange}
      ></ha-selector>`;
    return html` <label for="search">Icon</label>
      <div class="field">
        <ha-icon .icon=${this.value || fallback}></ha-icon>
        <input
          role="combobox"
          id="search"
          autocomplete="off"
          aria-autocomplete="list"
          aria-expanded=${String(this.open)}
          aria-controls="icons"
          aria-activedescendant=${this.open && this.filtered.length && this.active >= this.first && this.active < this.first + 15 ? "item-" + this.active : nothing}
          placeholder=${this.open ? "Search icons" : fallback}
          .value=${this.open ? this.query : this.value}
          @focus=${this.begin}
          @click=${this.begin}
          @keydown=${this.key}
          @input=${(e: Event) => {
            this.begin();
            this.filter((e.target as HTMLInputElement).value);
          }}
          @blur=${() => {
            this.open = false;
            this.requestUpdate();
          }}
        />
        ${this.value ? html`<button aria-label="Clear icon" @click=${() => this.select("")}><ha-icon icon="mdi:close"></ha-icon></button>` : nothing}
        <button
          aria-label="Browse icons"
          @mousedown=${(e: Event) => e.preventDefault()}
          @click=${() => {
            if (this.open) {
              this.open = false;
              this.requestUpdate();
            } else {
              this.shadowRoot?.querySelector("input")?.focus();
              this.begin();
            }
          }}
        >
          <ha-icon icon="mdi:chevron-down"></ha-icon>
        </button>
      </div>
      ${
        this.open
          ? html`<div class="menu">
              <small role="status"
                >${this.filtered.length ? this.filtered.length + " icons" : "No matching icons"}</small
              >
              <div
                id="icons"
                role="listbox"
                aria-label="Icons"
                @mousedown=${(e: Event) => e.preventDefault()}
                @scroll=${this.onScroll}
              >
                <div style=${"height:" + this.filtered.length * height + "px"}>
                  ${this.filtered
                    .slice(this.first, this.first + 15)
                    .map((name, i) => {
                      const index = this.first + i;
                      return html`<div
                        id=${"item-" + index}
                        role="option"
                        aria-selected=${String(this.active === index)}
                        aria-posinset=${index + 1}
                        aria-setsize=${this.filtered.length}
                        style=${"top:" + index * height + "px"}
                        @click=${() => this.select(name)}
                        title=${name}
                      >
                        <ha-icon .icon=${name}></ha-icon><span>${name}</span>
                      </div>`;
                    })}
                </div>
              </div>
            </div>`
          : nothing
      }`;
  }
  static styles = css`
    :host {
      display: block;
      min-width: 0;
      position: relative;
      margin: 10px 0;
    }
    ha-icon-picker,
    ha-selector {
      display: block;
      width: 100%;
      min-width: 0;
    }
    label {
      display: block;
      color: var(--muted);
      font-size: 14px;
      margin-bottom: 4px;
    }
    .field,
    [role="option"] {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 0 8px;
    }
    .field {
      border: 1px solid var(--edge);
      border-radius: 10px;
      height: 43px;
      padding-right: 2px;
    }
    .field:focus-within {
      outline: 2px solid var(--accent);
    }
    input,
    button {
      font: inherit;
      color: inherit;
      border: none;
      background: none;
      min-width: 0;
    }
    input {
      flex: 1;
      outline: none;
      width: 0;
      height: 100%;
    }
    button {
      padding: 0;
      min-width: 32px;
      height: 100%;
      color: var(--accent);
      cursor: pointer;
    }
    ha-icon {
      --mdc-icon-size: 20px;
      flex-shrink: 0;
    }
    .menu {
      position: absolute;
      top: calc(100% + 4px);
      right: 0;
      z-index: 3;
      width: max(100%, min(326px, 82vw));
      border: 1px solid var(--line);
      border-radius: 12px;
      background: var(--paper);
      box-shadow: 0 6px 22px #0003;
      overflow: hidden;
    }
    small {
      display: block;
      color: var(--muted);
      padding: 6px 10px;
    }
    #icons {
      max-height: min(264px, 38dvh);
      overflow: auto;
      overscroll-behavior: contain;
    }
    #icons > div {
      position: relative;
    }
    [role="option"] {
      position: absolute;
      left: 0;
      right: 0;
      height: 44px;
      cursor: pointer;
    }
    [role="option"]:hover,
    [aria-selected="true"] {
      background: var(--wash);
      color: var(--accent);
    }
    span {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  `;
}
if (!customElements.get("advanced-scenes-icon-picker"))
  customElements.define("advanced-scenes-icon-picker", SceneIconPicker);
