import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import { notFound } from "next/navigation";
import { DataTypeTemplate } from "@/components/seo/templates/DataTypeTemplate";
import {
  dataTypePages,
  findLive,
  livePages,
  seoMetadata,
} from "@/lib/seo-pages";

// Every page here is one URL's content, prerendered at build time from the sheet, so it can't
// share an App Shell across links: skip that check, and require the whole route to stay static.
export const instant = false;
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return livePages(dataTypePages).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/data-types/[slug]">): Promise<Metadata> {
  "use cache";
  cacheLife("days");
  const page = findLive(dataTypePages, (await params).slug);
  return page ? seoMetadata(page) : {};
}

export default async function Page({
  params,
}: PageProps<"/data-types/[slug]">) {
  const page = findLive(dataTypePages, (await params).slug);
  if (!page) notFound();
  return <DataTypeTemplate page={page} />;
}
