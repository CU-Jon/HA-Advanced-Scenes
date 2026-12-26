import { build } from "esbuild";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { Resvg } from "@resvg/resvg-js";
const brand = "custom_components/advanced_scenes/brand";
// Only index icon names. Home Assistant provides the artwork at runtime.
const mdi = "node_modules/@mdi/svg";
const catalog = JSON.parse(await readFile(mdi + "/meta.json", "utf8"));
await mkdir(brand, { recursive: true });
const svg = await readFile("frontend/icon.svg");
for (const size of [256, 512]) {
  const png = new Resvg(svg, { fitTo: { mode: "width", value: size } })
    .render()
    .asPng();
  await writeFile(brand + (size === 256 ? "/icon.png" : "/icon@2x.png"), png);
}
await build({
  define: {
    MDI_NAMES: JSON.stringify(
      catalog
        .map(({ name }) => name)
        .sort()
        .join(" "),
    ),
  },
  banner: {
    js:
      "/*! Lit, lit-element, lit-html and @lit/reactive-element\n" +
      (await readFile("node_modules/lit/LICENSE", "utf8")).replaceAll(
        "\r\n",
        "\n",
      ) +
      "*/\n/*! Icon names from @mdi/svg by Pictogrammers\n" +
      (await readFile(mdi + "/LICENSE", "utf8")).replaceAll("\r\n", "\n") +
      "*/",
  },
  entryPoints: ["frontend/panel.ts"],
  bundle: true,
  format: "esm",
  target: "es2022",
  minify: true,
  legalComments: "inline",
  charset: "utf8",
  outfile: "custom_components/advanced_scenes/frontend/panel.js",
});
