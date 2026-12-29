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
const motif = read("src/components/shared/zellige-motif.ts").match(/`(url\("[^`]*)`/)[1];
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
             background:oklch(0.978 0.006 80); color:oklch(0.23 0.025 265); padding:72px;
             display:flex; flex-direction:column; justify-content:space-between; font-family:"Hanken Grotesk"; }
      .motif { position:absolute; width:660px; height:660px; right:-330px; top:-15px; opacity:.2;
               background:oklch(0.55 0.13 42); -webkit-mask:${motif} center/contain no-repeat; }
      .brand { display:flex; align-items:center; gap:18px; font:700 30px Archivo; }
      .brand img { width:64px; height:64px; border-radius:16px; }
      h1 { margin:0; max-width:900px; font:700 80px/1.02 Archivo; font-stretch:112%; letter-spacing:-.035em; }
      h1 span { display:block; color:oklch(0.54 0.19 25); }
      p { margin:0; max-width:820px; font-size:28px; line-height:1.4; color:oklch(0.42 0.02 265); }
    </style></head><body><div class="motif"></div>
    <div class="brand"><img src="data:image/png;base64,${logo}">Atlas Munich</div>
    <h1>${home.heroTitle}<span>${home.heroTitleHighlight}</span></h1>
    <p>${home.heroSubtitle}</p></body></html>`,
    { waitUntil: "networkidle" }
  );
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: new URL(`public/og/${locale}.png`, root).pathname });
}
await browser.close();
