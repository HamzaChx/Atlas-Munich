// Renders the default link-preview image, one per language, into public/og.
// Guides draw their own (src/app/[locale]/guides/[slug]/opengraph-image.tsx).
//
// Run it again when the hero title changes:
//   npx -y -p playwright node scripts/render-og-images.mjs
// Uses the Chrome that is already installed. Fonts come from Google Fonts.

import { readFileSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(process.env.PLAYWRIGHT_FROM ?? import.meta.url);
const { chromium } = require("playwright");

const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8");
const scene = readFileSync(new URL("public/illustrations/balcony.webp", root)).toString("base64");
const logo = readFileSync(new URL("public/logo.png", root)).toString("base64");

mkdirSync(new URL("public/og", root), { recursive: true });
const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });

for (const locale of ["en", "fr", "de"]) {
  const { home } = JSON.parse(read(`messages/${locale}.json`));
  await page.setContent(
    `<!doctype html><html lang="${locale}"><head>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&family=Hanken+Grotesk:wght@400;600&display=block">
    <style>
      body { margin:0; width:1200px; height:630px; position:relative; overflow:hidden; box-sizing:border-box;
             background:#fffdf7; color:#112445; padding:64px;
             display:flex; flex-direction:column; justify-content:center; gap:36px; font-family:"Hanken Grotesk",sans-serif; }
      .scene { position:absolute; width:560px; right:40px; top:128px; }
      .brand { display:flex; align-items:center; gap:12px; font:800 28px Archivo,sans-serif; letter-spacing:-.04em; }
      .brand img { width:52px; height:52px; border-radius:50%; }
      h1 { margin:0; max-width:540px; font:800 76px/1.03 Archivo,sans-serif; letter-spacing:-.045em; }
      p { margin:0; max-width:510px; font-size:26px; line-height:1.35; color:#45536a; }
    </style></head><body><img class="scene" src="data:image/webp;base64,${scene}">
    <div class="brand"><img src="data:image/png;base64,${logo}">Atlas Munich</div>
    <h1>${home.heroTitle}<br>${home.heroTitleReply}</h1>
    <p>${home.heroSubtitle}</p></body></html>`,
    { waitUntil: "networkidle" }
  );
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: new URL(`public/og/${locale}.png`, root).pathname });
}
await browser.close();
