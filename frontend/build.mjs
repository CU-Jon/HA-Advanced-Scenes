import { build } from "esbuild";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { Resvg } from "@resvg/resvg-js";
const brand = "custom_components/advanced_scenes/brand";
await mkdir(brand, { recursive: true });
const svg = await readFile("frontend/icon.svg");
for (const size of [256, 512]) {
  const png = new Resvg(svg, { fitTo: { mode: "width", value: size } })
    .render()
    .asPng();
  await writeFile(brand + (size === 256 ? "/icon.png" : "/icon@2x.png"), png);
}
await build({
  banner: {
    js:
      "/*! Lit, lit-element, lit-html and @lit/reactive-element\n" +
      (await readFile("node_modules/lit/LICENSE", "utf8")).replaceAll(
        "\r\n",
        "\n",
      ) +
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
