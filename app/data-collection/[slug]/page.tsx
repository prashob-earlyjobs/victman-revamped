import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import { notFound } from "next/navigation";
import { categoryPages, livePages, findLive, seoMetadata } from "@/lib/seo-pages";
import { CategoryTemplate } from "@/components/seo/templates/CategoryTemplate";

// Every page here is one URL's content, prerendered at build time from the sheet, so it can't
// share an App Shell across links: skip that check, and require the whole route to stay static.
export const instant = false;
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return livePages(categoryPages).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/data-collection/[slug]">): Promise<Metadata> {
  "use cache";
  cacheLife("days");
  const page = findLive(categoryPages, (await params).slug);
  return page ? seoMetadata(page) : {};
}

export default async function Page({
  params,
}: PageProps<"/data-collection/[slug]">) {
  const page = findLive(categoryPages, (await params).slug);
  if (!page) notFound();
  return <CategoryTemplate page={page} />;
}
