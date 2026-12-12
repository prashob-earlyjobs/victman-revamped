import Link from "next/link";

export type VariationGroup = {
  label: string;
  items: { name: string; href?: string }[];
};

function capitalise(s: string) {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}

/**
 * Grouped static pills for capture variations. Links only when href is set
 * (caller passes seoHref results).
 */
export function VariationGroups({ groups }: { groups: VariationGroup[] }) {
  const shown = groups.filter((g) => g.items.length > 0);
  if (shown.length === 0) return null;

  return (
    <div>
      {shown.map((group, gi) => (
        <div
          key={group.label}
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
            {group.items.map((item) => {
              const pill = (
                <span className="font-semibold text-ink">
                  {capitalise(item.name)}
                </span>
              );
              const cls =
                "inline-flex max-w-full items-center rounded-full bg-surface px-4 py-2 text-sm ring-1 ring-line";
              return (
                <li key={`${group.label}-${item.name}`} className="max-w-full">
                  {item.href ? (
                    <Link
                      href={item.href}
                      className={`${cls} transition-colors hover:bg-mint hover:ring-mint-strong/50 motion-reduce:transition-none`}
                    >
                      {pill}
                    </Link>
                  ) : (
                    <span className={cls}>{pill}</span>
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
