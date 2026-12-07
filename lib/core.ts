import type { Metadata } from "next";
import corePagesJson from "@/lib/data/core-pages.json";
import categoriesJson from "@/lib/data/categories.json";
import tasksJson from "@/lib/data/tasks.json";
import industriesJson from "@/lib/data/industries.json";
import dataTypesJson from "@/lib/data/data-types.json";
import locationsJson from "@/lib/data/locations.json";
import solutionsJson from "@/lib/data/solutions.json";

export type CorePage = {
  path: string;
  pageName: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  searchIntent: string;
  targetBuyer: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  sections: string[];
  faqTopics: string[];
  buyerCta: string;
  partnerCta: string;
  indexing: string;
};

export type Category = {
  slug: string;
  name: string;
  recorded: string;
  environments: string[];
  modalities: string[];
  equipment: string[];
  sensitivity: string;
  capability: string;
};

export type Task = {
  key: string;
  task: string;
  category: string;
  businessType: string;
  environment: string;
  capability: string;
};

export type Industry = {
  slug: string;
  name: string;
  buyersBuild: string;
  relatedCategories: string[];
  indiaContext: string;
};

export type DataType = {
  slug: string;
  name: string;
  group: string;
  spec: string;
  equipment: string;
  delivery: string;
  capability: string;
};

export type Location = {
  slug: string;
  name: string;
  type: string;
  parent: string | null;
  clusters: string;
  languages: string[];
};

export type Solution = {
  slug: string;
  name: string;
  buyer: string;
  problem: string;
  dataMix: string[];
  relatedCategories: string[];
};

export const corePages = corePagesJson as CorePage[];
export const categories = categoriesJson as Category[];
export const tasks = tasksJson as Task[];
export const industries = industriesJson as Industry[];
export const dataTypes = dataTypesJson as DataType[];
export const locations = locationsJson as Location[];
export const solutions = solutionsJson as Solution[];

export function corePage(path: string): CorePage {
  const page = corePages.find((p) => p.path === path);
  if (!page) throw new Error(`Unknown core page: ${path}`);
  return page;
}

export function coreMetadata(path: string): Metadata {
  const page = corePage(path);
  return {
    title: page.seoTitle,
    description: page.metaDescription,
    keywords: [page.primaryKeyword, ...page.secondaryKeywords],
    alternates: { canonical: path },
    robots: page.indexing,
    openGraph: {
      title: page.seoTitle,
      description: page.metaDescription,
      url: path,
    },
  };
}

export const corePaths: string[] = corePages
  .map((p) => p.path)
  .filter((path) => path !== "/");
