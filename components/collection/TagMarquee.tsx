import type { CSSProperties } from "react";
import Link from "next/link";

export type TagMarqueeTag = string | { label: string; href?: string };

function tagLabel(tag: TagMarqueeTag) {
  return typeof tag === "string" ? tag : tag.label;
}

function tagHref(tag: TagMarqueeTag) {
  return typeof tag === "string" ? undefined : tag.href;
}

function TagPill({ tag }: { tag: TagMarqueeTag }) {
  const label = tagLabel(tag);
  const href = tagHref(tag);
  const className =
    "inline-flex whitespace-nowrap rounded-full border border-line bg-surface px-4 py-1.5 text-sm font-medium text-ink";

  if (href) {
    return (
      <Link href={href} className={`${className} transition-colors hover:border-accent/40 hover:text-accent-deep`}>
        {label}
      </Link>
    );
  }

  return <span className={className}>{label}</span>;
}

function TagList({
  tags,
  keyPrefix,
  hidden,
}: {
  tags: TagMarqueeTag[];
  keyPrefix: string;
  hidden?: boolean;
}) {
  return (
    <ul className="flex gap-3" aria-hidden={hidden || undefined}>
      {tags.map((tag) => (
        <li key={`${keyPrefix}-${tagLabel(tag)}`}>
          <TagPill tag={tag} />
        </li>
      ))}
    </ul>
  );
}

export function TagMarquee({
  tags,
  rows = 1,
  label = "Tags",
  reverse = false,
  duration,
}: {
  tags: TagMarqueeTag[];
  rows?: 1 | 2;
  label?: string;
  reverse?: boolean;
  /** Base loop duration in seconds for the first row. */
  duration?: number;
}) {
  const rowSets =
    rows === 2
      ? [tags.filter((_, i) => i % 2 === 0), tags.filter((_, i) => i % 2 === 1)]
      : [tags];

  const baseDuration = duration ?? 40;

  return (
    <div className="tag-marquee space-y-3" aria-label={label}>
      {rowSets.map((rowTags, rowIndex) => {
        if (rowTags.length === 0) return null;
        const seconds = rowIndex === 0 ? baseDuration : Math.round(baseDuration * 1.3);
        const style = {
          "--tag-marquee-duration": `${seconds}s`,
          animationDirection: reverse ? "reverse" : undefined,
        } as CSSProperties;

        return (
          <div key={rowIndex}>
            <div className="tag-marquee-animated overflow-hidden">
              <div className="tag-marquee-track flex w-max gap-3 pr-3" style={style}>
                <TagList tags={rowTags} keyPrefix={`a-${rowIndex}`} />
                <TagList tags={rowTags} keyPrefix={`b-${rowIndex}`} hidden />
              </div>
            </div>
            <ul className="tag-marquee-static hidden flex-wrap gap-3">
              {rowTags.map((tag) => (
                <li key={`static-${tagLabel(tag)}`}>
                  <TagPill tag={tag} />
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
