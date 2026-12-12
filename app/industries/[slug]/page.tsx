import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import { notFound } from "next/navigation";
import { IndustryTemplate } from "@/components/seo/templates/IndustryTemplate";
import {
  findLive,
  industryPages,
  livePages,
  seoMetadata,
} from "@/lib/seo-pages";

// Every page here is one URL's content, prerendered at build time from the sheet, so it can't
// share an App Shell across links: skip that check, and require the whole route to stay static.
export const instant = false;
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return livePages(industryPages).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/industries/[slug]">): Promise<Metadata> {
  "use cache";
  cacheLife("days");
  const page = findLive(industryPages, (await params).slug);
  return page ? seoMetadata(page) : {};
}

export default async function Page({
  params,
}: PageProps<"/industries/[slug]">) {
  const page = findLive(industryPages, (await params).slug);
  if (!page) notFound();
  return <IndustryTemplate page={page} />;
}
