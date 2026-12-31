import { mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const local = (path) => new URL(path, import.meta.url);
const assets = {
  logo: ["../../public/icon-192.png", "image/png"],
  river: ["editorial/isar.jpg", "image/jpeg"],
  study: ["../../public/illustrations/study.webp", "image/webp"],
  map: ["../../public/illustrations/map.webp", "image/webp"],
};
const art = Object.fromEntries(
  await Promise.all(
    Object.entries(assets).map(async ([name, [path, type]]) => [
      name,
      "data:" + type + ";base64," + (await readFile(local(path))).toString("base64"),
    ])
  )
);
const [css, bundle] = await Promise.all([
  readFile(local("plan-comparison.css"), "utf8").then((style) => style.replace(/^\uFEFF/, "")),
  build({
    absWorkingDir: fileURLToPath(local(".")),
    entryPoints: ["plan-comparison.jsx"],
    bundle: true,
    minify: true,
    write: false,
    format: "iife",
    legalComments: "inline",
    define: {
      __ATLAS_COMPARISON_ART__: JSON.stringify(art),
      "process.env.NODE_ENV": JSON.stringify("production"),
    },
  }),
]);
const script = bundle.outputFiles[0].text.replace(/<\/script/gi, "<\\/script");
await mkdir(local("dist/"), { recursive: true });
await writeFile(
  local("dist/plan-comparison.html"),
  '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Atlas Munich · Plans comparison</title><style>' +
    css +
    '</style></head><body><div id="root"></div><script>' +
    script +
    "</script></body></html>"
);
