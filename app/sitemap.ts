import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { corePage, corePaths } from "@/lib/core";
import { isReleased, releaseDate } from "@/lib/release";
import { live as liveSeo, liveSeoPaths } from "@/lib/seo-pages";
import { site } from "@/lib/site";

// Core hubs/legal + drip-released SEO pages. Cached for a day so the drip
// advances without a rebuild (Cache Components: use cache + cacheLife).
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("days");

  const fromCore = corePaths.filter(
    (path) => corePage(path).indexing === "index, follow",
  );
  const fromSeo = liveSeoPaths.filter(
    (path) => liveSeo[path].indexing === "index, follow" && isReleased(path),
  );
  const legal = [
    "/privacy-policy",
    "/terms-of-use",
    "/consent-data-rights",
  ] as const;
  const paths = [...new Set(["/", ...fromCore, ...fromSeo, ...legal])];
  const seoSet = new Set(fromSeo);

  return paths.map((path) => {
    const entry: MetadataRoute.Sitemap[number] = {
      url: `${site.url}${path === "/" ? "" : path}`,
    };
    if (seoSet.has(path)) {
      const day = releaseDate(path);
      if (day) entry.lastModified = day;
    }
    return entry;
  });
}
