import Link from "next/link";

const tones = ["bg-peach", "bg-mint", "bg-sky", "bg-lilac", "bg-butter"] as const;

const colClass = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
} as const;

export type TileItem = {
  title: string;
  body?: string;
  href?: string;
  tag?: string;
  chips?: string[];
  note?: string;
};

export function TileGrid({
  items,
  columns = 3,
}: {
  items: TileItem[];
  columns?: 2 | 3 | 4;
}) {
  return (
    <div className={`grid gap-4 ${colClass[columns]}`}>
      {items.map((item, i) => {
        const tone = tones[i % tones.length];
        const inner = (
          <>
            {item.tag ? (
              <span className="inline-block rounded-full bg-surface px-2.5 py-0.5 text-xs font-medium text-ink">
                {item.tag}
              </span>
            ) : null}
            <h3 className={`font-semibold text-ink ${item.tag ? "mt-3" : ""}`}>{item.title}</h3>
            {item.body ? (
              <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{item.body}</p>
            ) : null}
            {item.chips?.length ? (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {item.chips.map((chip) => (
                  <span
                    key={chip}
                    className="rounded-full bg-surface/80 px-2 py-0.5 text-[11px] text-ink"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            ) : null}
            {item.note ? (
              <p className="mt-3 text-xs italic text-muted">{item.note}</p>
            ) : null}
          </>
        );

        if (item.href) {
          return (
            <Link
              key={item.title + (item.href ?? "")}
              href={item.href}
              className={`block rounded-3xl ${tone} p-6 transition hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0`}
            >
              {inner}
            </Link>
          );
        }

        return (
          <div key={item.title} className={`rounded-3xl ${tone} p-6`}>
            {inner}
          </div>
        );
      })}
    </div>
  );
}
