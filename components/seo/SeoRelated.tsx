import Link from "next/link";
import {
  kindBase,
  kindLabel,
  liveLinks,
  type SeoKind,
  type SeoLink,
  type SeoPage,
} from "@/lib/seo-pages";
import { SectionHead } from "@/components/core/SectionHead";

const KIND_ORDER = Object.keys(kindBase) as SeoKind[];

function kindFromHref(href: string): SeoKind | null {
  for (const kind of KIND_ORDER) {
    const base = kindBase[kind];
    if (href === base || href.startsWith(`${base}/`)) return kind;
  }
  return null;
}

export function SeoRelated({ page }: { page: SeoPage }) {
  const groups = new Map<SeoKind, SeoLink[]>();

  const hub: SeoLink = {
    href: kindBase[page.kind],
    label: `All ${kindLabel[page.kind].toLowerCase()}`,
  };
  groups.set(page.kind, [hub]);

  for (const link of liveLinks(page)) {
    const kind = kindFromHref(link.href);
    if (!kind) continue;
    const list = groups.get(kind) ?? [];
    if (list.some((l) => l.href === link.href)) continue;
    list.push(link);
    groups.set(kind, list);
  }

  const rows = KIND_ORDER.filter((k) => groups.has(k)).map((kind) => ({
    kind,
    links: groups.get(kind)!,
  }));

  return (
    <section className="border-b border-line bg-paper py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHead eyebrow="Explore" title="Related links" tone="butter" />
        <div className="mt-6 space-y-5">
          {rows.map(({ kind, links }) => (
            <div key={kind}>
              <p className="text-sm font-medium text-muted">{kindLabel[kind]}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="inline-block rounded-full bg-surface px-4 py-2 text-sm font-medium text-ink hover:bg-accent-tint"
                    >
                      {l.label} →
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
