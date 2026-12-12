import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import { notFound } from "next/navigation";
import { LocationTemplate } from "@/components/seo/templates/LocationTemplate";
import {
  findLive,
  livePages,
  locationPages,
  seoMetadata,
} from "@/lib/seo-pages";

// Every page here is one URL's content, prerendered at build time from the sheet, so it can't
// share an App Shell across links: skip that check, and require the whole route to stay static.
export const instant = false;
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return livePages(locationPages).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/locations/[slug]">): Promise<Metadata> {
  "use cache";
  cacheLife("days");
  const page = findLive(locationPages, (await params).slug);
  return page ? seoMetadata(page) : {};
}

export default async function Page({
  params,
}: PageProps<"/locations/[slug]">) {
  const page = findLive(locationPages, (await params).slug);
  if (!page) notFound();
  return <LocationTemplate page={page} />;
}
