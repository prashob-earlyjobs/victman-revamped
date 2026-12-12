#!/usr/bin/env node
/**
 * Preview which SEO paths are drip-released as of a given IST calendar day.
 * Usage: npm run release:preview -- 2026-12-12
 *
 * Reads SEO_LAUNCH_DATE / SEO_PAGES_PER_DAY from the environment (.env via dotenv).
 * Ordering mirrors lib/release.ts: live pages by rank, then kind, then path.
 */
import "dotenv/config";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const KIND_ORDER = [
  "category",
  "solution",
  "industry",
  "data-type",
  "location",
  "task",
];

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PAGES_DIR = path.join(ROOT, "content/pages");

function parsePositiveInt(raw, fallback) {
  const n = Number(raw);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : fallback;
}

const SEO_LAUNCH_DATE = (process.env.SEO_LAUNCH_DATE ?? "").trim();
const SEO_PAGES_PER_DAY = parsePositiveInt(process.env.SEO_PAGES_PER_DAY, 20);

function walkJson(dir, acc = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walkJson(p, acc);
    else if (ent.name.endsWith(".json") && ent.name !== "live.json") acc.push(p);
  }
  return acc;
}

function utcDay(yyyyMmDd) {
  const [y, m, d] = yyyyMmDd.split("-").map(Number);
  return Date.UTC(y, m - 1, d);
}

function daysBetween(start, end) {
  return Math.round((utcDay(end) - utcDay(start)) / 86_400_000);
}

function kindIndex(kind) {
  const i = KIND_ORDER.indexOf(kind);
  return i === -1 ? KIND_ORDER.length : i;
}

const asOf = (process.argv[2] ?? "").trim();
if (!/^\d{4}-\d{2}-\d{2}$/.test(asOf)) {
  console.error("Usage: npm run release:preview -- YYYY-MM-DD");
  process.exit(1);
}

if (!SEO_LAUNCH_DATE) {
  console.error("SEO_LAUNCH_DATE is unset (add it to .env or the environment).");
  process.exit(1);
}

const pages = walkJson(PAGES_DIR)
  .map((f) => JSON.parse(fs.readFileSync(f, "utf8")))
  .filter((p) => p.live)
  .sort((a, b) => {
    if (a.rank !== b.rank) return a.rank - b.rank;
    const ka = kindIndex(a.kind);
    const kb = kindIndex(b.kind);
    if (ka !== kb) return ka - kb;
    return a.path.localeCompare(b.path);
  });

let count = 0;
if (asOf >= SEO_LAUNCH_DATE) {
  const days = daysBetween(SEO_LAUNCH_DATE, asOf);
  count = Math.min(pages.length, (days + 1) * SEO_PAGES_PER_DAY);
}

const released = pages.slice(0, count).map((p) => p.path);
console.log(
  `${released.length} released as of ${asOf} (launch ${SEO_LAUNCH_DATE}, ${SEO_PAGES_PER_DAY}/day, ${pages.length} live)`,
);
for (const p of released) console.log(p);
