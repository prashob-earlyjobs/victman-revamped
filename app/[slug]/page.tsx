import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPage, pages } from "@/lib/pages";
import { modalities } from "@/lib/modalities";
import { site } from "@/lib/site";
import { Faq } from "@/components/Faq";
import { CtaPair } from "@/components/CtaPair";
import { RelatedLinks } from "@/components/RelatedLinks";
import { JsonLd } from "@/components/JsonLd";
import { faqSchema } from "@/lib/schema";

// Template for every non-home row in the SEO sheet (category, industry,
// modality and task pages). Add a row to lib/pages.ts and it gets a page.
export function generateStaticParams() {
  return pages.map((p) => ({ slug: p.path.slice(1) }));
}

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const page = getPage((await params).slug);
  if (!page) return {};
  return {
    title: page.seoTitle,
    description: page.metaDescription,
    keywords: [page.primaryKeyword, ...page.secondaryKeywords],
    alternates: { canonical: page.path },
    robots: page.indexing,
    openGraph: { title: page.seoTitle, description: page.metaDescription, url: page.path },
  };
}

export default async function SheetPage({ params }: PageProps<"/[slug]">) {
  const page = getPage((await params).slug);
  if (!page) notFound();
  const modality = modalities.find((m) => m.slug === page.modalitySlug);

  return (
    <>
      {page.faqs.length > 0 && <JsonLd data={faqSchema(page)} />}
      <section className="border-b border-line bg-paper">
        <div className="mx-auto max-w-4xl px-4 py-20 sm:px-6">
          <p className="font-mono text-xs uppercase tracking-widest text-peach-ink">{page.pageType}</p>
          <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">{page.h1}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{page.intro}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href={site.ctas.buyer.href} className="rounded-full bg-accent px-6 py-3 text-center font-semibold text-ink hover:bg-accent-deep">{site.ctas.buyer.label}</a>
            <a href={site.ctas.partner.href} className="rounded-full bg-ink px-6 py-3 text-center font-semibold text-paper hover:bg-ink/90">{site.ctas.partner.label}</a>
          </div>
        </div>
      </section>
      {modality && (
        <section className="border-b border-line bg-surface py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6">
            <h2 className="text-2xl font-semibold">What you get</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-3">
              {modality.examples.map((e) => (
                <li key={e} className="rounded-2xl border border-line bg-paper p-5 font-medium shadow-sm">{e}</li>
              ))}
            </ul>
            <p className="mt-6 font-mono text-xs text-muted">Metadata: {modality.spec}</p>
          </div>
        </section>
      )}
      {page.faqs.length > 0 && <Faq items={page.faqs} />}
      <RelatedLinks links={page.related} />
      <CtaPair />
    </>
  );
}
