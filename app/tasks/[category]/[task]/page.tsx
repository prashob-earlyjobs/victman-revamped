import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import { notFound } from "next/navigation";
import { TaskTemplate } from "@/components/seo/templates/TaskTemplate";
import { findLive, livePages, seoMetadata, taskPages } from "@/lib/seo-pages";

// Every page here is one URL's content, prerendered at build time from the sheet, so it can't
// share an App Shell across links: skip that check, and require the whole route to stay static.
export const instant = false;
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return livePages(taskPages).map((p) => {
    const [category, task] = p.slug.split("/");
    return { category, task };
  });
}

export async function generateMetadata({
  params,
}: PageProps<"/tasks/[category]/[task]">): Promise<Metadata> {
  "use cache";
  cacheLife("days");
  const { category, task } = await params;
  const page = findLive(taskPages, `${category}/${task}`);
  return page ? seoMetadata(page) : {};
}

export default async function Page({
  params,
}: PageProps<"/tasks/[category]/[task]">) {
  const { category, task } = await params;
  const page = findLive(taskPages, `${category}/${task}`);
  if (!page) notFound();
  return <TaskTemplate page={page} />;
}
