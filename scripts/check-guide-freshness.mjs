#!/usr/bin/env node
// ============================================
// Atlas Munich – Guide freshness & content hash manifest check
//
// Usage:
//   node scripts/check-guide-freshness.mjs
//
// Scans src/data/guides.ts for every guide slug + lastUpdated date and flags
// any guide missing a valid YYYY-MM-DD date or older than 18 months.
// ============================================

import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const guidesPath = path.resolve(process.cwd(), "src/data/guides.ts");
const source = fs.readFileSync(guidesPath, "utf8");

const entryRe = /slug:\s*"([^"]+)"[\s\S]*?lastUpdated:\s*"([^"]+)"/g;
const now = Date.now();
const EIGHTEEN_MONTHS_MS = 18 * 30 * 24 * 60 * 60 * 1000;

let match;
let count = 0;
let stale = 0;

while ((match = entryRe.exec(source)) !== null) {
  count += 1;
  const [, slug, lastUpdated] = match;
  const parsed = Date.parse(lastUpdated);
  const hash = crypto.createHash("sha256").update(match[0]).digest("hex").slice(0, 10);

  if (Number.isNaN(parsed)) {
    console.error(`INVALID DATE: ${slug} (${lastUpdated})`);
    stale += 1;
    continue;
  }

  const ageMs = now - parsed;
  const flag = ageMs > EIGHTEEN_MONTHS_MS ? " [REVIEW]" : "";
  if (flag) stale += 1;
  console.log(`${slug.padEnd(36)} ${lastUpdated}  ${hash}${flag}`);
}

console.log(`\nChecked ${count} guides (${stale} flagged for freshness review).`);
