import { test, expect, type Page } from "@playwright/test";
import type { Library, Snapshot, Scene } from "../types";

test.beforeEach(async ({ page }) => {
  await page.setContent(
    "<style>body{margin:0}advanced-scenes-panel{height:100vh}</style><advanced-scenes-panel></advanced-scenes-panel>",
  );
  await page.addScriptTag({
    path: "custom_components/advanced_scenes/frontend/panel.js",
    type: "module",
  });
  await page.evaluate(async () => {
    await customElements.whenDefined("advanced-scenes-panel");
    const panel = document.querySelector("advanced-scenes-panel") as any;
    const data: Snapshot = {
      library: {
        version: 1,
        revision: 0,
        scenes: [],
        profiles: [],
        settings: {},
      },
      domains: ["light", "switch"],
      defaults: { power_delay_ms: 200 },
      metadata: { "light.one": { manufacturer: "Example" } },
      native: { "scene.source": "Source" },
      entities: {},
    };
    const light = (name: string) => ({
      state: "on",
      attributes: {
        friendly_name: name,
        brightness: 60,
        supported_color_modes: ["rgb", "color_temp"],
        min_color_temp_kelvin: 2200,
        max_color_temp_kelvin: 6000,
      },
    });
    const events: any[] = [];
    (window as any).events = events;
    panel.hass = {
      states: {
        "light.one": light("Pendant"),
        "light.two": light("Lamp"),
        "switch.fan": { state: "off", attributes: { friendly_name: "Fan" } },
      },
      callService: async (...args: any[]) => {
        events.push(args);
      },
      callWS: async (msg: {
        op: string;
        library: Library;
        scene: Scene;
        dry_run: boolean;
        targets: string[];
      }) => {
        events.push(structuredClone(msg));
        if (msg.op === "save") {
          data.library = structuredClone(msg.library);
          data.library.revision++;
          for (const s of data.library.scenes) {
            data.entities[s.id] = "scene.saved";
            panel.hass.states["scene.saved"] = {
              state: "unknown",
              attributes: {},
            };
          }
        }
        if (msg.op === "capture")
          return {
            targets: msg.targets.map((entity_id) => ({
              entity_id,
              power: "on",
              brightness: 60,
            })),
            warnings: [],
          };
        if (msg.op === "native")
          return {
            name: "Source",
            id: "b".repeat(32),
            targets: [{ entity_id: "light.one", power: "off" }],
            warnings: [],
          };
        if (msg.op === "import") return msg.library;
        if (msg.op === "activity") return [];
        if (msg.op === "restore") return { results: [{ status: "sent" }] };
        if (msg.op === "run")
          return {
            ...(!msg.dry_run && { preview_id: "a".repeat(32), timeout: 300 }),
            dry_run: msg.dry_run,
            results: [
              {
                entity_id: "light.one",
                initial: "on",
                commands: [
                  { delay_ms: 0, service: "turn_on", data: { brightness: 60 } },
                ],
                notes: [],
                status: "planned",
                duration_ms: 0,
                queue_ms: 0,
              },
            ],
          };
        return structuredClone(data);
      },
    };
  });
});

async function fits(page: Page) {
  expect(
    await page
      .locator("advanced-scenes-panel")
      .evaluate((el) => el.scrollWidth - el.clientWidth),
  ).toBeLessThanOrEqual(1);
}
const button = (p: Page, name: string) =>
  p.getByRole("button", { name, exact: true });
const events = (p: Page) => p.evaluate(() => (window as any).events);
test("bulk edit, preview, save, activate, duplicate and delete", async ({
  page,
}) => {
  await button(page, "New scene").click();
  await page.getByLabel("Scene name").fill("Twilight");
  await button(page, "Add entities").click();
  await page.getByRole("checkbox", { name: /Pendant/ }).check();
  await page.getByRole("checkbox", { name: /Lamp/ }).check();
  await button(page, "Add selected (2)").click();
  await page.getByRole("checkbox", { name: "Brightness" }).check();
  await page.getByLabel("Brightness value").fill("45");
  await page.getByLabel("Brightness value").blur();
  await page
    .getByRole("combobox", { name: "Color", exact: true })
    .selectOption("rgb_color");
  await fits(page);
  await button(page, "Dry run").click();
  await expect(
    page.getByText("No commands sent.", { exact: false }),
  ).toBeVisible();
  await button(page, "Close").click();
  expect(
    (await events(page)).filter((e: any) => e.op === "restore"),
  ).toHaveLength(0);
  await button(page, "Live preview").click();
  await button(page, "Continue").click();
  await expect(
    page.getByText("Commands were sent", { exact: false }),
  ).toBeVisible();
  await button(page, "Close").click();
  await expect(page.getByText(/Restore commands sent/)).toBeVisible();
  expect((await events(page)).filter((e: any) => e.op === "restore")).toEqual([
    {
      type: "advanced_scenes/editor",
      op: "restore",
      preview_id: "a".repeat(32),
    },
  ]);
  await button(page, "Save scene").click();
  await expect(page.getByText("Twilight", { exact: true })).toBeVisible();
  const targets = (await events(page)).find((m: any) => m.op === "save").library
    .scenes[0].targets;
  expect(targets).toHaveLength(2);
  for (const row of targets)
    expect(row).toMatchObject({
      brightness_pct: 45,
      rgb_color: [255, 175, 90],
    });
  await fits(page);
  await button(page, "Activate").click();
  await expect(page.getByText("Twilight activated")).toBeVisible();
  await button(page, "Duplicate").click();
  await expect(page.getByLabel("Scene name")).toHaveValue("Twilight copy");
  await button(page, "Capture all").click();
  await expect(page.getByText("Captured 2 states.")).toBeVisible();
  await button(page, "Save scene").click();
  await button(page, "Delete").last().click();
  await button(page, "Continue").click();
  await expect(button(page, "Delete")).toHaveCount(1);
});
test("profiles, defaults, native import and portable review", async ({
  page,
}) => {
  await button(page, "Profiles").click();
  await button(page, "New profile").click();
  await page.getByLabel("Profile name").fill("Paced");
  await page.getByLabel("Manufacturer").fill("Example");
  await expect(page.getByText("1 matching lights")).toBeVisible();
  await page.getByLabel("After power (ms)").fill("410");
  await page.getByLabel("Force brightness change").selectOption("true");
  const level = page.getByLabel("Brightness offset (levels)");
  await expect(level).toHaveAttribute("min", "1");
  await level.fill("6");
  await page.getByLabel("Brightness adjustment delay (ms)").fill("130");
  await page.getByLabel("Force color change").selectOption("true");
  const hue = page.getByLabel("Hue offset (degrees)");
  await expect(hue).toHaveAttribute("step", "0.001");
  await hue.fill("11.339");
  await page.getByLabel("Color adjustment delay (ms)").fill("350");
  await page.getByLabel("Force color temperature change").selectOption("true");
  const offset = page.getByLabel("Temperature offset (mireds)");
  await expect(offset).toHaveAttribute("min", "1");
  await offset.fill("4");
  await page.getByLabel("Temperature adjustment delay (ms)").fill("275");
  await fits(page);
  await button(page, "Save profile").click();
  await button(page, "Defaults").click();
  await page.getByLabel("Command sequence").selectOption("combined");
  await button(page, "Save defaults").click();
  await button(page, "Scenes").click();
  await button(page, "Import").click();
  await page.getByRole("button", { name: /Source/ }).click();
  await button(page, "Replace target").click();
  await page.getByRole("radio", { name: /Lamp/ }).check();
  await button(page, "Replace").click();
  await page
    .getByRole("combobox", { name: "Profile", exact: true })
    .selectOption({ label: "Paced" });
  await button(page, "Save scene").click();
  await expect(button(page, "Activate")).toBeVisible();
  const lib = (await events(page))
    .filter((m: any) => m.op === "save")
    .at(-1).library;
  expect(lib.profiles[0].settings).toMatchObject({
    power_delay_ms: 410,
    force_brightness_change: true,
    brightness_offset: 6,
    brightness_delay_ms: 130,
    force_color_change: true,
    color_offset_degrees: 11.339,
    color_delay_ms: 350,
    force_color_temp_change: true,
    color_temp_offset_mireds: 4,
    color_temp_delay_ms: 275,
  });
  expect(lib.settings.sequence).toBe("combined");
  expect(lib.scenes[0].targets).toEqual([
    { entity_id: "light.two", power: "off" },
  ]);
  expect(lib.scenes[0].profile).toBe(lib.profiles[0].id);
  await button(page, "Import").click();
  await page.locator("input[type=file]").setInputFiles({
    name: "x.json",
    mimeType: "application/json",
    buffer: Buffer.from(JSON.stringify(lib)),
  });
  await expect(button(page, "Import copies")).toBeVisible();
  await fits(page);
});

async function draft(page: Page) {
  await button(page, "Import").click();
  await page.getByRole("button", { name: /Source/ }).click();
}

test("search, browse, clear and save the icon", async ({ page }) => {
  await page.evaluate(() => {
    (window as any).customIcons = {
      local: { getIconList: async () => [{ name: "rooftop-lamp" }] },
      unavailable: {
        getIconList: async () => {
          throw Error("not loaded");
        },
      },
    };
  });
  await draft(page);
  const combo = page.getByRole("combobox", { name: "Icon", exact: true });
  await combo.click();
  await expect(page.getByRole("listbox")).toBeVisible();
  await expect(
    page.getByRole("listbox").getByRole("option").first(),
  ).toHaveAttribute("aria-setsize", /^7\d{3}$/);
  await fits(page);
  await combo.fill("rooftop lamp");
  await expect(
    page.getByRole("option", { name: "local:rooftop-lamp" }),
  ).toBeVisible();
  await combo.fill("zzz-no-such-icon");
  await expect(page.getByText("No matching icons")).toBeVisible();
  await combo.fill("LightBulb");
  await expect(
    page.getByRole("listbox").getByRole("option").first(),
  ).toHaveText("mdi:lightbulb");
  await page
    .getByRole("option", { name: "mdi:lightbulb", exact: true })
    .click();
  await expect(combo).toHaveValue("mdi:lightbulb");
  await combo.click();
  await combo.fill("weather");
  await combo.press("Escape");
  await expect(combo).toHaveValue("mdi:lightbulb");
  await button(page, "Clear icon").click();
  await expect(combo).toHaveValue("");
  await button(page, "Browse icons").click();
  await combo.fill("moon");
  await combo.press("ArrowDown");
  const active = await page
    .locator("[role=option][aria-selected=true]")
    .innerText();
  await combo.press("Enter");
  await expect(combo).toHaveValue(active);
  await button(page, "Save scene").click();
  expect(
    (await events(page)).find((e: any) => e.op === "save").library.scenes[0]
      .icon,
  ).toBe(active);
});

test("native picker selection and clearing", async ({ page }) => {
  await page.evaluate(() =>
    customElements.define("ha-icon-picker", class extends HTMLElement {}),
  );
  await draft(page);
  const picker = page.locator("ha-icon-picker");
  const select = (value: string) =>
    picker.evaluate(
      (el, value) =>
        el.dispatchEvent(
          new CustomEvent("value-changed", {
            bubbles: true,
            composed: true,
            detail: { value },
          }),
        ),
      value,
    );
  await select("custom:night-light");
  await expect(picker).toHaveJSProperty("value", "custom:night-light");
  await select("");
  await expect(picker).toHaveJSProperty("value", "");
});

test("Escape, explicit restore and leaving the panel each end a preview once", async ({
  page,
}) => {
  await draft(page);
  for (const mode of ["escape", "restore", "leave"]) {
    await button(page, "Live preview").click();
    await button(page, "Continue").click();
    const end = button(page, "End preview and restore");
    await expect(end).toBeVisible();
    if (mode === "leave")
      await page.locator("advanced-scenes-panel").evaluate((el) => el.remove());
    else if (mode === "escape") await page.keyboard.press("Escape");
    else await end.click();
    await expect(end).toHaveCount(0);
  }
  expect(
    (await events(page)).filter((e: any) => e.op === "restore"),
  ).toHaveLength(3);
});
