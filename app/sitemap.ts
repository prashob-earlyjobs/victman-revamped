import type { MetadataRoute } from "next";
import { corePage, corePaths } from "@/lib/core";
import { pages } from "@/lib/pages";
import { site } from "@/lib/site";

// Only indexable rows go in the sitemap.
export default function sitemap(): MetadataRoute.Sitemap {
  const fromCore = corePaths.filter(
    (path) => corePage(path).indexing === "index, follow",
  );
  const fromPages = pages
    .filter((p) => p.indexing === "index, follow")
    .map((p) => p.path);
  const paths = [...new Set(["/", ...fromCore, ...fromPages])];

  return paths.map((path) => ({
    url: `${site.url}${path === "/" ? "" : path}`,
  }));
}
