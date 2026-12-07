import { site } from "./site";
import { modalities } from "./modalities";
import type { FaqItem, PageEntry } from "./pages";

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${site.url}/#organization`,
    name: site.name,
    legalName: site.legalName,
    url: site.url,
    email: site.email,
    description:
      "Victaman is an AI training data collection company in India. We collect egocentric and exocentric video, desk and screen workflows, speech, images, sensor and robotics data to each buyer's specification, with consent.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bengaluru",
      addressRegion: site.region,
      addressCountry: site.country,
    },
    areaServed: "Worldwide",
    sameAs: Object.values(site.social),
    knowsAbout: modalities.map((m) => m.name),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.name,
    publisher: { "@id": `${site.url}/#organization` },
  };
}

export function serviceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "AI training data collection",
    provider: { "@id": `${site.url}/#organization` },
    areaServed: "Worldwide",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Data collection services",
      itemListElement: modalities.map((m) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: m.name, description: m.short },
      })),
    },
  };
}

export function faqSchemaFrom(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function faqSchema(page: PageEntry) {
  return faqSchemaFrom(page.faqs);
}
