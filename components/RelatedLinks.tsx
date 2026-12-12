import Link from "next/link";
import { corePaths } from "@/lib/core";
import { pages } from "@/lib/pages";
import { hasPage } from "@/lib/seo-pages";

// Only links to pages that exist, so no internal link ever 404s.
function isLivePath(href: string) {
  return (
    href === "/" ||
    pages.some((p) => p.path === href) ||
    corePaths.includes(href) ||
    hasPage(href)
  );
}

export function RelatedLinks({ links }: { links: { label: string; href: string }[] }) {
  const live = links.filter((l) => isLivePath(l.href));
  if (!live.length) return null;
  return (
    <section className="border-b border-line bg-sand py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-sm font-bold text-peach-ink">Related</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {live.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="inline-block rounded-full bg-surface px-4 py-2 text-sm font-medium text-ink hover:bg-accent-tint">
                {l.label} →
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
