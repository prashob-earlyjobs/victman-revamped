import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import { notFound } from "next/navigation";
import {
  findLive,
  livePages,
  seoMetadata,
  solutionPages,
} from "@/lib/seo-pages";
import { SolutionTemplate } from "@/components/seo/templates/SolutionTemplate";

// Every page here is one URL's content, prerendered at build time from the sheet, so it can't
// share an App Shell across links: skip that check, and require the whole route to stay static.
export const instant = false;
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return livePages(solutionPages).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/solutions/[slug]">): Promise<Metadata> {
  "use cache";
  cacheLife("days");
  const page = findLive(solutionPages, (await params).slug);
  return page ? seoMetadata(page) : {};
}

export default async function Page({
  params,
}: PageProps<"/solutions/[slug]">) {
  const page = findLive(solutionPages, (await params).slug);
  if (!page) notFound();
  return <SolutionTemplate page={page} />;
}
