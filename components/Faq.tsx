import type { FaqItem } from "@/lib/pages";
import { site } from "@/lib/site";

export function Faq({
  items,
  eyebrow = "FAQ",
  title = "Questions teams ask.",
  id = "faq",
}: {
  items: FaqItem[];
  eyebrow?: string;
  title?: string;
  id?: string;
}) {
  return (
    <section id={id} className="scroll-mt-16 border-b border-line bg-surface py-20">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <div>
          <p className="text-sm font-bold text-butter-ink">{eyebrow}</p>
          <h2 className="mt-3 text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            {title}
          </h2>
          <p className="mt-4 text-muted">
            Can&apos;t find it? Write to{" "}
            <a href={`mailto:${site.email}`} className="font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink">
              {site.email}
            </a>
          </p>
        </div>
        <div className="divide-y divide-line border-y border-line">
          {items.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-medium text-ink [&::-webkit-details-marker]:hidden">
                {f.q}
                <span
                  aria-hidden="true"
                  className="shrink-0 text-2xl leading-none text-muted transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
