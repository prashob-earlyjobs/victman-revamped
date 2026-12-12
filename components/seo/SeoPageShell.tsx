import type { ComponentProps, ReactNode } from "react";
import {
  breadcrumbSchema,
  faqPageSchema,
  sectionKey,
  type SeoPage,
} from "@/lib/seo-pages";
import { PageHero } from "@/components/core/PageHero";
import { SectionHead } from "@/components/core/SectionHead";
import { CtaPair } from "@/components/CtaPair";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { SeoRelated } from "@/components/seo/SeoRelated";
import { placeholder } from "@/components/seo/media";
import { mediaUrl } from "@/lib/media";

type Tone = NonNullable<ComponentProps<typeof SectionHead>["tone"]>;

export function SeoPageShell({
  page,
  eyebrow,
  heroTag,
  tint,
  sections,
}: {
  page: SeoPage;
  eyebrow: string;
  heroTag: string;
  tint: "peach" | "mint" | "sky" | "lilac" | "butter";
  sections: Record<
    string,
    { eyebrow: string; tone?: Tone; sub?: string; body: ReactNode }
  >;
}) {
  const orderedSections = page.sections;

  // Alternate backgrounds across the custom sections that actually render.
  const customKeys = orderedSections
    .map((name) => sectionKey(name))
    .filter((key) => !["answer", "faqs", "related", "ctas"].includes(key) && sections[key]);

  return (
    <>
      <JsonLd data={breadcrumbSchema(page)} />
      {page.faqs.length > 0 ? <JsonLd data={faqPageSchema(page)} /> : null}

      <PageHero
        variant="collage"
        eyebrow={eyebrow}
        h1={page.h1}
        lead={page.directAnswer}
        tint={tint}
        images={[
          {
            src: page.media?.hero
              ? mediaUrl(page.media.hero)
              : placeholder(1200, 1500),
            alt: page.h1,
            annotations: { ratio: 1200 / 1500, tag: heroTag },
          },
        ]}
      />

      {orderedSections.map((name) => {
        const key = sectionKey(name);

        if (key === "answer") return null;

        if (key === "faqs") {
          return (
            <Faq
              key={name}
              items={page.faqs}
              eyebrow="FAQs"
              title="Questions buyers ask"
            />
          );
        }

        if (key === "related") {
          return <SeoRelated key={name} page={page} />;
        }

        if (key === "ctas") {
          return <CtaPair key={name} />;
        }

        const entry = sections[key];
        if (!entry) return null;

        const bg = customKeys.indexOf(key) % 2 === 0 ? "bg-surface" : "bg-paper";

        return (
          <section
            key={name}
            className={`border-b border-line ${bg} py-10 sm:py-12`}
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              {entry.sub ? (
                <div className="md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] md:items-end md:gap-10">
                  <SectionHead
                    eyebrow={entry.eyebrow}
                    tone={entry.tone}
                    title={name}
                  />
                  <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg md:mt-0 md:pb-2">
                    {entry.sub}
                  </p>
                </div>
              ) : (
                <SectionHead
                  eyebrow={entry.eyebrow}
                  tone={entry.tone}
                  title={name}
                />
              )}
              <div className="mt-6">{entry.body}</div>
            </div>
          </section>
        );
      })}
    </>
  );
}
