// Typed access to the SEO sheet pages: content/pages/<kind>/<slug>.json, written by
// `npm run seed:pages` (scripts/seo/build_seo_pages.py) from
// data/seo/Victaman_500_Page_SEO_Master_v2.xlsx. The files come in through the generated
// manifest.ts (static imports), so `next dev` picks up a re-seed without a restart.
// Server-only: never import this from a client component.
import { liveFile, pageFiles } from "./manifest";
import type { Metadata } from "next";
import { isReleased } from "@/lib/release";
import { site } from "@/lib/site";
import { topUpFaqs } from "./faqs";

export type SeoKind = "category" | "industry" | "task" | "data-type" | "location" | "solution";
export type SeoFaq = { q: string; a: string };
export type SeoLink = { href: string; label: string };
type Ref = { slug: string; name: string };

/** Optional real photo URLs for sample SEO pages; missing slots keep placeholder(). */
export type SeoPageMedia = {
  hero?: string;
  environments?: string[];
  image?: string;
  objects?: string;
  cluster?: string;
  tasks?: string[];
  origins?: string[];
  /** Clip basenames under /media/seo/ (e.g. "seo-dc-auto-video" → .mp4 + .jpg). */
  videos?: {
    cover?: string;
    taskExplorer?: string;
    main?: string;
    modality?: string;
    dataMix?: string;
    rig?: string;
    /** Category pages: clip per task key, shown when that task is picked; others fall back to taskExplorer. */
    tasks?: Record<string, string>;
  };
};

type Base<K extends SeoKind, D> = {
  kind: K;
  path: string;
  slug: string;
  number: number;
  name: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  searchIntent: string;
  targetBuyer: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  angle: string;
  /** Section names in the sheet's order, e.g. "Direct answer", ..., "FAQs", "Related links", "CTAs". */
  sections: string[];
  modalities: string[];
  geo: string;
  indexing: "index, follow" | "noindex, follow";
  capability: string;
  flagged: boolean;
  /** Internal linking targets from the sheet. Use liveLinks() to drop targets that have no page yet. */
  links: SeoLink[];
  parent: string;
  directAnswer: string;
  faqs: SeoFaq[];
  live: boolean;
  /** Order within the family (live rows first, in sheet taxonomy order). */
  rank: number;
  data: D;
  /** Real photo paths when present; components fall back to placeholder() otherwise. */
  media?: SeoPageMedia;
};

/** A modality with its Data Types row (spec from the sheet) when one matches. */
export type ModalityInfo = { name: string; dataType: string | null; spec: string | null };

export type CategoryPage = Base<"category", {
  modalityInfo: ModalityInfo[];
  name: string;
  recorded: string;
  environments: string[];
  modalities: string[];
  equipment: string[];
  sensitivity: string;
  consent: string;
  tasks: { key: string; name: string; businessType: string; environment: string }[];
  /** Locations whose sheet "Industry clusters" cell names this category. */
  where: (Ref & { type: string; cluster: string })[];
}>;

export type IndustryPage = Base<"industry", {
  modalityInfo: ModalityInfo[];
  name: string;
  buyersBuild: string;
  goals: string[];
  relatedCategories: Ref[];
  indiaContext: string;
  modalities: string[];
  sensitivity: string;
  consent: string;
  tasks: { key: string; name: string; businessType: string }[];
}>;

export type TaskPage = Base<"task", {
  name: string;
  category: Ref;
  businessType: string;
  environment: string;
  objects: string[];
  steps: string[];
  captureNote: string;
  source: string;
  equipment: string[];
  sensitivity: string;
  consent: string;
  sourceRef: { category: string; task: string } | null;
}>;

export type DataTypePage = Base<"data-type", {
  name: string;
  group: string;
  spec: string[];
  specText: string;
  equipment: string[];
  delivery: string;
  usedBy: Ref[];
  language: string | null;
  recruitedIn: (Ref & { type: string })[];
}>;

export type LocationPage = Base<"location", {
  name: string;
  type: string;
  parent: Ref | null;
  clusters: string[];
  languages: string[];
  children: Ref[];
}>;

export type SolutionPage = Base<"solution", {
  name: string;
  buyer: string;
  problem: string;
  dataMix: string[];
  relatedCategories: Ref[];
}>;

export type SeoPage = CategoryPage | IndustryPage | TaskPage | DataTypePage | LocationPage | SolutionPage;

const allPages = (pageFiles as SeoPage[]).map((p) => ({ ...p, faqs: topUpFaqs(p) }) as SeoPage).slice().sort((x, y) => x.rank - y.rank);

function ofKind<P extends SeoPage>(kind: SeoKind): P[] {
  return allPages.filter((p) => p.kind === kind) as P[];
}

export const categoryPages = ofKind<CategoryPage>("category");
export const industryPages = ofKind<IndustryPage>("industry");
export const taskPages = ofKind<TaskPage>("task");
export const dataTypePages = ofKind<DataTypePage>("data-type");
export const locationPages = ofKind<LocationPage>("location");
export const solutionPages = ofKind<SolutionPage>("solution");

export const live = liveFile as Record<string, { name: string; kind: SeoKind; indexing: string }>;

/** Base path of each family, also its hub page. */
export const kindBase: Record<SeoKind, string> = {
  category: "/data-collection",
  industry: "/industries",
  task: "/tasks",
  "data-type": "/data-types",
  location: "/locations",
  solution: "/solutions",
};

export const kindLabel: Record<SeoKind, string> = {
  category: "Data collection",
  industry: "Industries",
  task: "Tasks",
  "data-type": "Data types",
  location: "Locations",
  solution: "Solutions",
};

/** All live SEO page paths (for the sitemap). */
export const liveSeoPaths = Object.keys(live);

/** True when a path has a page: a live SEO page or a hub. */
export function hasPage(path: string): boolean {
  return path in live || Object.values(kindBase).includes(path);
}

/** href for an SEO page if it is live, otherwise undefined (render as plain text). */
export function seoHref(path: string): string | undefined {
  return path in live ? path : undefined;
}

export function liveLinks(page: SeoPage): SeoLink[] {
  return page.links.filter((l) => hasPage(l.href));
}

/** Live pages of one family, for generateStaticParams. */
export function livePages<P extends SeoPage>(pages: P[]): P[] {
  return pages.filter((p) => p.live);
}

/** Looks up a live page by slug ("agriculture" or "automotive/oil-fluid-change"). */
export function findLive<P extends SeoPage>(pages: P[], slug: string): P | undefined {
  return pages.find((p) => p.live && p.slug === slug);
}

/** Rebuild truncated sheet titles; leave intact ones alone. */
export function pageTitle(page: SeoPage): string {
  if (!page.seoTitle.endsWith("…")) return page.seoTitle;
  const h1 = page.h1.charAt(0).toUpperCase() + page.h1.slice(1);
  const withBrand = `${h1} | Victaman`;
  return withBrand.length <= 65 ? withBrand : h1;
}

export function seoMetadata(page: SeoPage, now = new Date()): Metadata {
  const title = pageTitle(page);
  return {
    title: { absolute: title },
    description: page.metaDescription,
    keywords: [page.primaryKeyword, ...page.secondaryKeywords],
    alternates: { canonical: page.path },
    robots: isReleased(page.path, now) ? page.indexing : "noindex, follow",
    openGraph: { title, description: page.metaDescription, url: page.path, type: "website" },
  };
}

/** Home > family hub > (task category) > page. */
export function breadcrumbs(page: SeoPage): { name: string; path: string }[] {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: kindLabel[page.kind], path: kindBase[page.kind] },
  ];
  if (page.kind === "task" && page.data.category.slug) {
    const catPath = `/data-collection/${page.data.category.slug}`;
    if (hasPage(catPath)) crumbs.push({ name: page.data.category.name, path: catPath });
  }
  crumbs.push({ name: page.h1, path: page.path });
  return crumbs;
}

export function breadcrumbSchema(page: SeoPage) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbs(page).map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: `${site.url}${c.path === "/" ? "" : c.path}`,
    })),
  };
}

export function faqPageSchema(page: SeoPage) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/** Maps a sheet section name to a stable key the templates switch on. */
export function sectionKey(section: string): string {
  const s = section.toLowerCase();
  const rules: [RegExp, string][] = [
    [/^direct answer$/, "answer"],
    [/^faqs?$/, "faqs"],
    [/^related links$/, "related"],
    [/^ctas$/, "ctas"],
    [/data collection covers$/, "covers"],
    [/^tasks in this category$/, "tasks"],
    [/^data modalities$/, "modalities"],
    [/^equipment typically used$/, "equipment"],
    [/^recording environments$/, "environments"],
    [/^consent and permissions$/, "consent"],
    [/^quality requirements/, "quality"],
    [/^where in india/, "where"],
    [/teams build with real-world data$/, "builds"],
    [/^tasks we can scope/, "tasks"],
    [/^relevant data modalities$/, "modalities"],
    [/^permissions in this industry$/, "consent"],
    [/^example model goals$/, "goals"],
    [/activity involves$/, "involves"],
    [/^why buyers want this data$/, "why"],
    [/^data we can capture$/, "capture"],
    [/^collection protocol$/, "protocol"],
    [/^objects and tools in frame$/, "objects"],
    [/^variations worth capturing$/, "variations"],
    [/^task-specific quality checks$/, "quality"],
    [/^source catalogue reference$/, "source"],
    [/^specification$/, "spec"],
    [/^capability$/, "capability"],
    [/^recording methodology$/, "methodology"],
    [/^categories that commonly use/, "usedBy"],
    [/^language coverage$/, "languages"],
    [/speakers are recruited$/, "recruited"],
    [/^recording types available$/, "recordingTypes"],
    [/^industry clusters/, "clusters"],
    [/^languages for speech/, "languages"],
    [/^tasks that suit this location$/, "tasks"],
    [/^partner coverage$/, "coverage"],
    [/^the problem$/, "problem"],
    [/^recommended data mix$/, "mix"],
    [/^example tasks$/, "tasks"],
    [/^where the data comes from$/, "origin"],
  ];
  return rules.find(([re]) => re.test(s))?.[1] ?? "unknown";
}
