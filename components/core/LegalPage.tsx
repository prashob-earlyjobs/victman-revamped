import Link from "next/link";
import type { ReactNode } from "react";
import { PageHero } from "@/components/core/PageHero";
import { site } from "@/lib/site";

export type LegalSection = {
  heading: string;
  body: string[];
};

/** Turn bare site paths (e.g. /data-security-privacy) into internal links. */
function linkifyPaths(text: string): ReactNode[] {
  const parts = text.split(/(\/[a-z0-9-]+(?:\/[a-z0-9-]+)*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("/") && /^\/[a-z0-9-]+(?:\/[a-z0-9-]+)*$/.test(part)) {
      return (
        <Link
          key={`${part}-${i}`}
          href={part}
          className="font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
        >
          {part}
        </Link>
      );
    }
    return part;
  });
}

export function LegalPage({
  eyebrow,
  h1,
  lead,
  updated,
  sections,
}: {
  eyebrow: string;
  h1: string;
  lead: string;
  updated: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <PageHero
        variant="compact"
        tint="sky"
        eyebrow={eyebrow}
        h1={h1}
        lead={lead}
      />

      <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <div className="rounded-2xl bg-butter p-4 text-sm text-butter-ink">
          <p>
            Draft for review. This page is a general summary and is not legal
            advice; it will be updated after legal review.
          </p>
          <p className="mt-2">Last updated: {updated}</p>
        </div>

        {sections.map((section) => (
          <section key={section.heading}>
            <h2 className="mt-10 text-2xl font-bold text-ink">
              {section.heading}
            </h2>
            {section.body.map((paragraph) => (
              <p key={paragraph} className="mt-3 leading-relaxed text-muted">
                {linkifyPaths(paragraph)}
              </p>
            ))}
          </section>
        ))}

        <p className="mt-10 leading-relaxed text-muted">
          Questions: write to{" "}
          <a
            href={`mailto:${site.email}`}
            className="font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
          >
            {site.email}
          </a>
          .
        </p>
        <p className="mt-3 text-sm text-muted">
          {site.legalName} · CIN: {site.cin} · Bengaluru, India
        </p>
      </article>
    </>
  );
}
