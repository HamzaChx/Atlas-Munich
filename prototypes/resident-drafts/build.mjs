import { mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const local = (path) => new URL(path, import.meta.url);
const files = {
  logo: "icon-192.png",
  qr: "whatsapp-qr.svg",
  hero: "hero/hero-poster.jpg",
  balcony: "illustrations/balcony.webp",
  map: "illustrations/map.webp",
  study: "illustrations/study.webp",
  work: "illustrations/work.webp",
  guides: "masonry/guides.webp",
  community: "masonry/community.webp",
  monacensia: "editorial/monacensia.jpg",
  tram: "editorial/tram.jpg",
  isar: "editorial/isar.jpg",
};
const mediaTypes = {
  png: "image/png",
  svg: "image/svg+xml",
  jpg: "image/jpeg",
  webp: "image/webp",
};

async function inlineFile(path, mime) {
  const contents = await readFile(local(path));
  return `data:${mime};base64,${contents.toString("base64")}`;
}

async function localFonts() {
  const fontPackages = [
    ["Archivo", "archivo"],
    ["Hanken Grotesk", "hanken-grotesk"],
  ];
  const fonts = await Promise.all(
    fontPackages.map(async ([name, packageName]) => {
      const folder = `../guides-3d/node_modules/@fontsource-variable/${packageName}`;
      try {
        const [data, license] = await Promise.all([
          inlineFile(`${folder}/files/${packageName}-latin-wght-normal.woff2`, "font/woff2"),
          readFile(local(`${folder}/LICENSE`), "utf8"),
        ]);
        return {
          face: `@font-face { font-family: "${name}"; font-style: normal; font-weight: 100 900; font-display: swap; src: url(${data}) format("woff2"); }`,
          license,
        };
      } catch (error) {
        if (error.code !== "ENOENT") throw error;
        return { face: "", license: "" };
      }
    })
  );
  return fonts;
}

const [images, css, fonts] = await Promise.all([
  Promise.all(
    Object.entries(files).map(async ([name, path]) => [
      name,
      await inlineFile(
        path.startsWith("editorial/") ? path : "../../public/" + path,
        mediaTypes[path.split(".").at(-1)]
      ),
    ])
  ).then(Object.fromEntries),
  readFile(local("style.css"), "utf8"),
  localFonts(),
]);

const { outputFiles } = await build({
  absWorkingDir: fileURLToPath(local(".")),
  entryPoints: ["app.jsx"],
  bundle: true,
  minify: true,
  write: false,
  format: "iife",
  legalComments: "inline",
  define: {
    __ATLAS_IMAGES__: JSON.stringify(images),
    "process.env.NODE_ENV": JSON.stringify("production"),
  },
});

const fontStyles = fonts.map((font) => font.face).join("\n");
const notices = fonts
  .map((font) => font.license)
  .filter(Boolean)
  .join("\n\n");
const js = outputFiles[0].text.replace(/<\/script/gi, "<\\/script");
const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="robots" content="noindex">
    <link rel="icon" href="${images.logo}">
    <title>Atlas Munich · Resident website drafts</title>
    <style>${fontStyles}\n${css}</style>
  </head>
  <body>
    <div id="root"></div>
    <noscript>Turn on JavaScript to switch between the Atlas Munich website drafts.</noscript>
    <script>${js}</script>
  </body>
</html>
${notices ? `<!--\n${notices}\n-->` : ""}`;

await mkdir(local("dist/"), { recursive: true });
await writeFile(local("dist/index.html"), html);
console.log("Built prototypes/resident-drafts/dist/index.html");
