export interface State {
  entity_id: string;
  state: string;
  attributes: Record<string, any>;
}
export interface Hass {
  states: Record<string, State>;
  callWS<T>(message: Record<string, unknown>): Promise<T>;
  callService(
    domain: string,
    name: string,
    data: Record<string, unknown>,
  ): Promise<unknown>;
  language: string;
}
export type Settings = Record<string, string | number | boolean>;
export interface Layer {
  settings?: Settings;
  profile?: string;
}
export interface Target extends Layer {
  entity_id: string;
  power: "on" | "off" | "keep";
  [k: string]: any;
}
export interface Scene extends Layer {
  id: string;
  name: string;
  icon?: string;
  targets: Target[];
}
export interface Profile {
  id: string;
  name: string;
  settings: Settings;
  match: Record<string, string>;
}
export interface Library {
  version: number;
  revision: number;
  scenes: Scene[];
  profiles: Profile[];
  settings: Settings;
}
export interface Snapshot {
  library: Library;
  defaults: Settings;
  domains: string[];
  entities: Record<string, string>;
  native: Record<string, string>;
  metadata: Record<string, Record<string, string | null>>;
}
export interface Result {
  entity_id: string;
  source: string;
  duration_ms: number;
  queue_ms: number;
  profiles?: string[];
  settings?: Settings;
  initial: string;
  error?: string;
  notes: string[];
  status: string;
  commands: {
    service: string;
    data: Record<string, unknown>;
    delay_ms: number;
    at_ms?: number;
    duration_ms?: number;
  }[];
}
export interface Run {
  preview_id?: string;
  timeout?: number;
  name: string;
  started: string;
  dry_run: boolean;
  duration_ms: number;
  results: Result[];
}
export const id = () =>
  Array.from(crypto.getRandomValues(new Uint8Array(16)), (x) =>
    x.toString(16).padStart(2, "0"),
  ).join("");
export const colors = [
  "rgb_color",
  "color_temp_kelvin",
  "hs_color",
  "xy_color",
  "rgbw_color",
  "rgbww_color",
  "color_name",
  "white",
];
export function formatColor(t: Target) {
  if (t.rgb_color) return "rgb(" + t.rgb_color.join(",") + ")";
  if (t.hs_color)
    return "hsl(" + t.hs_color[0] + " " + t.hs_color[1] + "% 60%)";
  if (t.color_temp_kelvin)
    return t.color_temp_kelvin > 4500 ? "#bcdfff" : "#ffc879";
  return t.power === "off" ? "var(--secondary-text-color)" : "var(--accent)";
}
export const names: Record<string, string> = {
  rgb_color: "RGB",
  color_temp_kelvin: "Temperature",
  hs_color: "Hue & saturation",
  xy_color: "XY",
  rgbw_color: "RGBW",
  rgbww_color: "RGBWW",
  color_name: "Named color",
  white: "White channel",
};
export const fields: [string, string, string[] | number, string?][] = [
  [
    "sequence",
    "Command sequence",
    ["brightness_first", "color_first", "combined", "single"],
    "Combined sends attributes together after power. Single sends everything in one call.",
  ],
  ["power_delay_ms", "After power (ms)", 10000],
  ["step_delay_ms", "Between attributes (ms)", 10000],
  [
    "repeats",
    "Extra attribute passes",
    3,
    "Repeat the resolved values, including after a relative adjustment.",
  ],
  [
    "force_power",
    "Always send power",
    ["false", "true"],
    "Also send power when the reported state already matches.",
  ],
  [
    "trust_attributes",
    "Trust reported values",
    ["false", "true"],
    "Skip matching attributes only for reliable devices.",
  ],
  ["brightness_mode", "Brightness", ["apply", "ignore"]],
  ["color_mode", "Color", ["apply", "ignore", "rgb"]],
  [
    "force_color_temp_change",
    "Force color temperature change",
    ["false", "true"],
    "For lights that stay in color mode when switching to white. Set Color to Apply. Sends a nearby white first, even if the reported temperature matches.",
  ],
  [
    "color_temp_offset_mireds",
    "Temperature offset (mireds)",
    100,
    "Default 3. The intermediate white stays within the light’s range.",
  ],
  [
    "color_temp_delay_ms",
    "Temperature adjustment delay (ms)",
    10000,
    "Wait between the two temperatures. Start with 200 ms.",
  ],
  ["transition", "Transition (seconds)", 6553],
  ["transition_mode", "Apply transition", ["last", "each", "disabled"]],
];
export const label = (s: unknown) =>
  String(s) === "false"
    ? "No"
    : String(s) === "true"
      ? "Yes"
      : String(s)
          .replaceAll("_", " ")
          .replace(/^./, (x) => x.toUpperCase());
export const value = (e: Event) => (e.currentTarget as HTMLInputElement).value;
export const failures = (r: Run) =>
  r.results.filter((d) => ["unavailable", "error"].includes(d.status)).length;
