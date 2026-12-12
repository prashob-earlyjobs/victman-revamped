// Re-export drip helpers from the env-based scheduler in lib/release.ts.
export {
  todayInIndia,
  releaseDate,
  isReleased,
  orderedSeoPaths,
  releasedPaths,
  releasedCount,
  SEO_LAUNCH_DATE,
  SEO_PAGES_PER_DAY,
} from "@/lib/release";
