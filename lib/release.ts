// Drip-release SEO template pages: SEO_PAGES_PER_DAY paths become indexable each
// calendar day (Asia/Kolkata) starting at SEO_LAUNCH_DATE.
// Rank on each page JSON is per-kind (0..n−1 within the family). The drip list is
// global: sort by rank, then kind order below, then path.
import { pageFiles } from "@/lib/seo-pages/manifest";

const KIND_ORDER = [
  "category",
  "solution",
  "industry",
  "data-type",
  "location",
  "task",
] as const;

type Kind = (typeof KIND_ORDER)[number];

type PageRow = {
  path: string;
  kind: string;
  rank: number;
  live?: boolean;
};

function parsePositiveInt(raw: string | undefined, fallback: number): number {
  const n = Number(raw);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : fallback;
}

export const SEO_LAUNCH_DATE = (process.env.SEO_LAUNCH_DATE ?? "").trim();
export const SEO_PAGES_PER_DAY = parsePositiveInt(process.env.SEO_PAGES_PER_DAY, 20);

function normalizePath(path: string): string {
  if (path.length > 1 && path.endsWith("/")) return path.slice(0, -1);
  return path;
}

function kindIndex(kind: string): number {
  const i = KIND_ORDER.indexOf(kind as Kind);
  return i === -1 ? KIND_ORDER.length : i;
}

/** Calendar date in Asia/Kolkata (UTC+5:30) as YYYY-MM-DD. Plain offset math, no Intl. */
export function todayInIndia(now = new Date()): string {
  const istMs = now.getTime() + (5 * 60 + 30) * 60 * 1000;
  const d = new Date(istMs);
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, "0");
  const day = String(d.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/** Parse YYYY-MM-DD to a UTC midnight timestamp for day arithmetic. */
function utcDay(yyyyMmDd: string): number {
  const [y, m, d] = yyyyMmDd.split("-").map(Number);
  return Date.UTC(y, m - 1, d);
}

function addDays(yyyyMmDd: string, days: number): string {
  const ms = utcDay(yyyyMmDd) + days * 86_400_000;
  const d = new Date(ms);
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, "0");
  const day = String(d.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/** Whole calendar days from start to end (both YYYY-MM-DD); 0 when equal. */
function daysBetween(start: string, end: string): number {
  return Math.round((utcDay(end) - utcDay(start)) / 86_400_000);
}

/** Instant at 12:00 IST on YYYY-MM-DD (for preview CLI as-of dates). */
export function noonIst(yyyyMmDd: string): Date {
  const [y, m, d] = yyyyMmDd.split("-").map(Number);
  // 12:00 IST = 06:30 UTC
  return new Date(Date.UTC(y, m - 1, d, 6, 30));
}

/** Global drip order of live SEO paths. */
export const orderedSeoPaths: string[] = (pageFiles as PageRow[])
  .filter((p) => p.live)
  .slice()
  .sort((a, b) => {
    if (a.rank !== b.rank) return a.rank - b.rank;
    const ka = kindIndex(a.kind);
    const kb = kindIndex(b.kind);
    if (ka !== kb) return ka - kb;
    return a.path.localeCompare(b.path);
  })
  .map((p) => p.path);

const indexByPath = new Map(orderedSeoPaths.map((p, i) => [p, i]));

/** How many SEO paths are released as of `now` (IST calendar). */
export function releasedCount(now = new Date()): number {
  if (!SEO_LAUNCH_DATE) return 0;
  const today = todayInIndia(now);
  if (today < SEO_LAUNCH_DATE) return 0;
  const days = daysBetween(SEO_LAUNCH_DATE, today);
  return Math.min(orderedSeoPaths.length, (days + 1) * SEO_PAGES_PER_DAY);
}

export function releasedPaths(now = new Date()): string[] {
  return orderedSeoPaths.slice(0, releasedCount(now));
}

/** IST calendar date when this path first becomes released, if it is a drip SEO path. */
export function releaseDate(path: string): string | undefined {
  if (!SEO_LAUNCH_DATE) return undefined;
  const idx = indexByPath.get(normalizePath(path));
  if (idx === undefined) return undefined;
  return addDays(SEO_LAUNCH_DATE, Math.floor(idx / SEO_PAGES_PER_DAY));
}

/**
 * True when the path is not in the SEO drip list (core/hub/legal) or its slot
 * has already opened for the IST calendar day of `now`.
 */
export function isReleased(path: string, now = new Date()): boolean {
  const idx = indexByPath.get(normalizePath(path));
  if (idx === undefined) return true;
  return idx < releasedCount(now);
}
