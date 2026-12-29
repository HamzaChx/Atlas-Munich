import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const require = createRequire(import.meta.url);
const local = (name) => new URL(name, import.meta.url);
const iconNames = [
  "archive",
  "book-open",
  "calendar-days",
  "files",
  "key-round",
  "mail",
  "mail-open",
  "pin",
  "ticket",
  "arrow-up-right",
  "briefcase-business",
  "chevron-left",
  "chevron-right",
  "file-text",
  "graduation-cap",
  "heart-pulse",
  "house",
  "landmark",
  "list",
  "map",
  "map-pin",
  "minus",
  "move",
  "plus",
  "rotate-cw",
  "route",
  "scan",
  "search",
  "signpost",
  "store",
];
const icons = Object.fromEntries(
  await Promise.all(
    iconNames.map(async (name) => {
      const content = await readFile(require.resolve(`lucide-static/icons/${name}.svg`), "utf8");
      return [name, content.replace("<svg", '<svg aria-hidden="true" focusable="false"').trim()];
    })
  )
);
const fonts = await Promise.all(
  [
    ["Archivo", "archivo"],
    ["Hanken Grotesk", "hanken-grotesk"],
  ].map(async ([name, packageName]) => {
    const font = await readFile(
      local(
        `node_modules/@fontsource-variable/${packageName}/files/${packageName}-latin-wght-normal.woff2`
      )
    );
    return `@font-face { font-family: "${name}"; font-style: normal; font-weight: 100 900; font-display: swap; src: url(data:font/woff2;base64,${font.toString("base64")}) format("woff2"); }`;
  })
);
const [{ outputFiles }, css, template] = await Promise.all([
  build({
    absWorkingDir: fileURLToPath(local(".")),
    entryPoints: ["app.js"],
    bundle: true,
    format: "iife",
    minify: true,
    write: false,
    legalComments: "inline",
    define: { __ATLAS_ICONS__: JSON.stringify(icons) },
  }),
  readFile(local("style.css"), "utf8"),
  readFile(local("index.html"), "utf8"),
]);
const logo = await readFile(local("../../public/icon-192.png"));
const html = template
  .replace("INLINE_LOGO", () => `data:image/png;base64,${logo.toString("base64")}`)
  .replace("/* INLINE_STYLES */", () => css.replace("/* INLINE_FONTS */", () => fonts.join("\n")))
  .replace("/* INLINE_SCRIPT */", () => outputFiles[0].text.replace(/<\/script/gi, "<\\/script"));
const dependencies = [
  ["Three.js", "three"],
  ["Lucide icons", "lucide-static"],
  ["Archivo", "@fontsource-variable/archivo"],
  ["Hanken Grotesk", "@fontsource-variable/hanken-grotesk"],
];
const notices = await Promise.all(
  dependencies.map(async ([name, packageName]) => {
    const license = await readFile(local(`node_modules/${packageName}/LICENSE`), "utf8");
    return `${name}\n\n${license.trim()}`;
  })
);
await mkdir(local("dist/"), { recursive: true });
await writeFile(local("dist/index.html"), `${html}\n<!--\n${notices.join("\n\n")}\n-->\n`);
console.log("Built prototypes/guides-3d/dist/index.html");
