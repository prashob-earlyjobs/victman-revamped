import Link from "next/link";
import { seoHref, type LocationPage } from "@/lib/seo-pages";

const childPill =
  "inline-flex max-w-full items-center rounded-full bg-surface px-4 py-2 text-sm font-semibold text-ink ring-1 ring-line";

export function CoveragePanel({ page }: { page: LocationPage }) {
  const beingBuilt = page.indexing.startsWith("noindex");
  const status = beingBuilt ? "Being built" : "Listed";
  const parent = page.data.parent;
  const parentHref = parent ? seoHref(`/locations/${parent.slug}`) : undefined;
  const children = page.data.children;
  const placeLabel =
    page.data.type === "country"
      ? "States and regions"
      : page.data.type === "state"
        ? "Cities and places"
        : "Nearby places";

  return (
    <div>
      <div className="rounded-3xl bg-butter ring-1 ring-line md:flex md:items-stretch">
        <div className="p-6 sm:p-8 md:flex-1">
          <span className="font-mono text-[11px] uppercase tracking-widest text-butter-ink">
            Partner coverage
          </span>
          <h3 className="mt-2 font-display text-2xl font-bold text-ink">
            {status}
          </h3>
          <p className="mt-1.5 text-sm text-muted">
            Collection partners in {page.data.name}.
          </p>
        </div>

        {parent ? (
          <div className="border-t border-line p-6 sm:p-8 md:flex-1 md:border-l md:border-t-0">
            <span className="font-mono text-[11px] uppercase tracking-widest text-muted">
              Parent location
            </span>
            <p className="mt-2 text-lg font-semibold text-ink">
              {parentHref ? (
                <Link
                  href={parentHref}
                  className="transition-colors hover:text-accent-deep motion-reduce:transition-none"
                >
                  {parent.name}
                </Link>
              ) : (
                parent.name
              )}
            </p>
            <p className="mt-1.5 text-sm text-muted">{page.geo}</p>
          </div>
        ) : (
          <div className="border-t border-line p-6 sm:p-8 md:flex-1 md:border-l md:border-t-0">
            <span className="font-mono text-[11px] uppercase tracking-widest text-muted">
              Scope
            </span>
            <p className="mt-2 text-lg font-semibold text-ink">{page.data.name}</p>
            <p className="mt-1.5 text-sm text-muted">{page.geo}</p>
          </div>
        )}

        <div className="flex items-center border-t border-line p-6 sm:p-8 md:border-l md:border-t-0">
          <Link
            href="/collection-partners"
            className="inline-flex rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper transition hover:bg-ink/90 motion-reduce:transition-none"
          >
            Become a Collection Partner
          </Link>
        </div>
      </div>

      {children.length > 0 ? (
        <div className="mt-8 md:grid md:grid-cols-[10rem_1fr] md:gap-6 md:py-2">
          <div className="mb-3 md:mb-0">
            <span className="font-mono text-xs uppercase tracking-widest text-ink">
              {placeLabel}
            </span>
          </div>
          <ul className="flex flex-wrap gap-2">
            {children.map((child) => {
              const href = seoHref(`/locations/${child.slug}`);
              return (
                <li key={child.slug} className="max-w-full">
                  {href ? (
                    <Link
                      href={href}
                      className={`${childPill} transition-colors hover:bg-sky hover:ring-sky-strong/50 motion-reduce:transition-none`}
                    >
                      {child.name}
                    </Link>
                  ) : (
                    <span className={childPill}>{child.name}</span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
