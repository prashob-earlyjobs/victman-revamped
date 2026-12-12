import Link from "next/link";
import { seoHref, type DataTypePage } from "@/lib/seo-pages";

const PLACE_GROUPS = [
  { type: "country", label: "Country" },
  { type: "state", label: "States" },
  { type: "region", label: "Regions" },
  { type: "city", label: "Cities" },
] as const;

/** Grouped place pills; links only when the location page is live. */
export function RecruitedPlaces({ page }: { page: DataTypePage }) {
  const places = page.data.recruitedIn;

  if (places.length === 0) {
    const india = seoHref("/locations/india");
    const label = page.data.language ?? page.data.name;
    return (
      <div className="rounded-3xl bg-sky p-6 ring-1 ring-line sm:p-8">
        <span className="font-mono text-xs uppercase tracking-widest text-muted">
          Recruitment
        </span>
        <p className="mt-3 text-ink">
          {label}
          {india ? (
            <>
              {" · "}
              <Link
                href={india}
                className="font-semibold text-accent-deep hover:underline"
              >
                See India coverage →
              </Link>
            </>
          ) : null}
        </p>
      </div>
    );
  }

  const known = new Set<string>(PLACE_GROUPS.map((g) => g.type));
  const groups: { type: string; label: string; items: typeof places }[] =
    PLACE_GROUPS.map((g) => ({
      ...g,
      items: places.filter((p) => p.type === g.type),
    })).filter((g) => g.items.length > 0);

  const other = places.filter((p) => !known.has(p.type));
  if (other.length > 0) {
    groups.push({ type: "other", label: "Places", items: other });
  }

  return (
    <div>
      {groups.map((group, gi) => (
        <div
          key={group.type}
          className={`md:grid md:grid-cols-[10rem_1fr] md:gap-6 ${
            gi === 0 ? "py-6" : "border-t border-line py-6"
          }`}
        >
          <div className="mb-3 md:mb-0">
            <span className="font-mono text-xs uppercase tracking-widest text-ink">
              {group.label}
            </span>
          </div>
          <ul className="flex flex-wrap gap-2">
            {group.items.map((place) => {
              const href = seoHref(`/locations/${place.slug}`);
              const cls =
                "inline-flex max-w-full items-center rounded-full bg-surface px-4 py-2 text-sm ring-1 ring-line";
              return (
                <li key={place.slug} className="max-w-full">
                  {href ? (
                    <Link
                      href={href}
                      className={`${cls} transition-colors hover:bg-sky hover:ring-sky-strong/50 motion-reduce:transition-none`}
                    >
                      <span className="font-semibold text-ink">{place.name}</span>
                    </Link>
                  ) : (
                    <span className={cls}>
                      <span className="font-semibold text-ink">{place.name}</span>
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}
