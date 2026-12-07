import Link from "next/link";
import { corePaths } from "@/lib/core";
import { pages } from "@/lib/pages";
import { SectionHead } from "@/components/core/SectionHead";

const PLACEHOLDER = "https://placehold.co/600x600?text=img";

function isLivePath(href: string) {
  return (
    href === "/" ||
    pages.some((p) => p.path === href) ||
    corePaths.includes(href)
  );
}

export function ChildTiles({
  eyebrow,
  title,
  items,
}: {
  eyebrow?: string;
  title: string;
  items: { title: string; href: string; image?: string }[];
}) {
  const tiles = items.slice(0, 8);

  return (
    <div>
      <SectionHead eyebrow={eyebrow ?? "Explore"} title={title} />
      <ul className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {tiles.map((item) => {
          const image = item.image ?? PLACEHOLDER;
          const live = isLivePath(item.href);
          const body = (
            <>
              <div className="aspect-square overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={image}
                  alt={item.image ? item.title : "Image placeholder"}
                  className="media-vivid h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="flex min-h-[3.5rem] items-start p-4">
                <p className="line-clamp-2 text-sm font-semibold leading-snug text-ink sm:text-base">
                  {item.title}
                </p>
              </div>
            </>
          );

          return (
            <li key={item.href} className="h-full">
              {live ? (
                <Link
                  href={item.href}
                  className="flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-paper transition hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  {body}
                </Link>
              ) : (
                <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-paper">
                  {body}
                </div>
              )}
            </li>
          );
        })}
      </ul>
      {/* TODO: "See all" link goes here once child pages exist. */}
    </div>
  );
}
