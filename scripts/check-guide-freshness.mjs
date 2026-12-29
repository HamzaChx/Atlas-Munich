#!/usr/bin/env node
// ============================================
// Atlas Munich – what is due for a check
//
// Usage:
//   npm run guides:freshness
//
// Lists the guides nobody has compared with their official source for six
// months, which is when the page starts to warn its readers, and the figures
// in facts.ts whose `until` date has passed. Exits with 1 if anything is due.
// ============================================

import fs from "node:fs";

const read = (file) => fs.readFileSync(new URL(`../src/data/${file}`, import.meta.url), "utf8");
const today = new Date().toISOString().slice(0, 10);
const limit = new Date();
limit.setMonth(limit.getMonth() - 6);
const sixMonthsAgo = limit.toISOString().slice(0, 10);

const guides = [
  ...read("guides.ts").matchAll(/^ {4}slug: "([^"]+)"[\s\S]*?lastVerified: "([^"]+)"/gm),
].map(([, name, verified]) => ({ name, date: verified, due: verified < sixMonthsAgo }));

const figures = [
  ...read("facts.ts").matchAll(
    /^ {2}(\w+): \{\n {4}value:[\s\S]*?what: "([^"]+)"[\s\S]*?until: "([^"]+)"/gm
  ),
].map(([, name, what, until]) => ({ name, what, date: until, due: until <= today }));

const print = (title, rows) => {
  console.log(`\n${title}`);
  for (const { name, date, due, what } of rows) {
    console.log(`${due ? "DUE " : "ok  "} ${date}  ${name}${due && what ? ` (${what})` : ""}`);
  }
};
print("Guides, by the date they were last verified", guides);
print("Figures, by the date of the next check", figures);

const due = [...guides, ...figures].filter((row) => row.due);
console.log(`\n${guides.length} guides, ${figures.length} figures, ${due.length} due.`);
process.exitCode = due.length > 0 ? 1 : 0;
