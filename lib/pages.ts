// One entry per row of the Victaman SEO sheet. The columns below mirror the
// sheet so new rows can be pasted in without touching the templates.
import { corePage } from "@/lib/core";

export type FaqItem = { q: string; a: string };

export type PageEntry = {
  path: string; // "/" or "/some-slug"
  pageName: string;
  pageType: "Core page" | "Category" | "Industry" | "Modality" | "Task";
  primaryKeyword: string;
  secondaryKeywords: string[];
  seoTitle: string;
  metaDescription: string;
  h1: string;
  intro: string; // the "direct answer" paragraph under the H1
  faqs: FaqItem[];
  related: { label: string; href: string }[];
  indexing: "index, follow" | "noindex, follow";
  modalitySlug?: string; // ties a modality page to lib/modalities.ts
};

export const home: PageEntry = {
  path: "/",
  pageName: "Home",
  pageType: "Core page",
  primaryKeyword: "AI data collection India",
  secondaryKeywords: [
    "real-world data collection India",
    "AI training data collection company",
    "AI data sourcing India",
  ],
  seoTitle: "Victaman | Real-World AI Data Collection in India",
  metaDescription: corePage("/").metaDescription,
  h1: "Real-world data collection for the next generation of AI",
  intro:
    "Victaman is an AI training data collection company in India. Egocentric or exocentric, hands-on or at a desk, in any Indian language: if a model can learn from it and it can be captured with consent, we collect it to your specification.",
  faqs: [
    {
      q: "What does Victaman do?",
      a: "Victaman is an AI data collection company based in Bengaluru. We design and run real-world data collection projects in India, capturing video, speech, images and robotics demonstrations that AI teams use to train and evaluate models.",
    },
    {
      q: "Does Victaman sell ready-made datasets?",
      a: "Our focus is custom collection built to your specification, so the data is new, consented and owned on the terms you agree with us. If you need something quickly, tell us; we can advise on the fastest way to get a usable first batch.",
    },
    {
      q: "Can you collect something that is not listed on the website?",
      a: "Yes. Send us the data you need, the volume and the format. If it can be captured ethically and with consent in India, we will scope it and propose a collection plan.",
    },
    {
      q: "How do projects usually start?",
      a: "Most projects start with a short call and a written spec. We then run a small pilot so you can check the data against your requirements before we scale collection.",
    },
    {
      q: "How do you handle consent?",
      a: "Every participant gives informed consent before any capture, in a language they understand. Consent records are stored alongside the data, and personal information is handled according to the agreed project terms and applicable Indian law.",
    },
  ],
  related: [
    { label: "Data collection services", href: "/data-collection" },
    { label: "Data types", href: "/data-types" },
    { label: "Industries", href: "/industries" },
    { label: "Tasks we collect", href: "/tasks" },
    { label: "Locations", href: "/locations" },
    { label: "Solutions", href: "/solutions" },
  ],
  indexing: "index, follow",
};

// Sheet rows other than core pages are served by the SEO templates in
// lib/seo-pages (app/data-collection/[slug], app/tasks/[category]/[task], ...).
export const pages: PageEntry[] = [];

export function getPage(slug: string) {
  return pages.find((p) => p.path === `/${slug}`);
}
