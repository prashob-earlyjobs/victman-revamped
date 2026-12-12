import type { ReactNode } from "react";
import { MediaAnnotations } from "@/components/core/MediaAnnotations";
import { LazyVideo } from "@/components/LazyVideo";
import { mediaUrl } from "@/lib/media";

type MediaProp = {
  src: string;
  alt: string;
  kind: "img" | "video";
  poster?: string;
};

export type ChecklistItem = {
  text: string;
};

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mt-0.5 h-5 w-5 shrink-0 text-mint-ink"
      aria-hidden="true"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function checklistMediaAnnotation(media: MediaProp): {
  tag: string;
  hud?: string;
} {
  const hay = `${media.src} ${media.alt}`.toLowerCase();

  if (media.kind === "video") {
    if (hay.includes("egocentric") || hay.includes("pov")) {
      return { tag: "Video · egocentric" };
    }
    return { tag: "Video · scene" };
  }

  if (
    hay.includes("laptop") ||
    hay.includes("screen") ||
    hay.includes("redacted") ||
    /\bform\b/.test(hay)
  ) {
    return { tag: "Screen · desk task" };
  }
  if (
    hay.includes("checklist") ||
    hay.includes("reviewer") ||
    hay.includes("quality-assurance")
  ) {
    return { tag: "QA · frame review" };
  }
  if (hay.includes("brief") || hay.includes("request-data")) {
    return { tag: "Brief · capture spec" };
  }
  if (
    hay.includes("camera") ||
    hay.includes("coordinator") ||
    hay.includes("collection-partners")
  ) {
    return { tag: "Setup · camera rig" };
  }

  return { tag: "Capture · on site" };
}

export function SplitChecklist({
  items,
  media,
  children,
  reverse = false,
}: {
  items: ChecklistItem[];
  media?: MediaProp;
  children?: ReactNode;
  reverse?: boolean;
}) {
  const annotation = media ? checklistMediaAnnotation(media) : null;

  const mediaBlock = children ? (
    <div className="overflow-hidden rounded-3xl border border-line bg-ink">
      {children}
    </div>
  ) : media ? (
    <div className="overflow-hidden rounded-3xl border border-line bg-ink">
      <div className="relative aspect-[4/3] overflow-hidden">
        {media.kind === "video" ? (
          <LazyVideo
            src={media.src}
            poster={media.poster}
            className="media-vivid h-full w-full object-cover"
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={mediaUrl(media.src)}
            alt={media.alt}
            className="media-vivid h-full w-full object-cover"
            loading="lazy"
          />
        )}
        {annotation ? (
          <MediaAnnotations
            ratio={4 / 3}
            tag={annotation.tag}
          />
        ) : null}
      </div>
    </div>
  ) : null;

  const checklist = (
    <ul className="space-y-4">
      {items.map((item) => (
        <li key={item.text} className="flex gap-3 text-ink">
          <CheckIcon />
          <span className="leading-relaxed">{item.text}</span>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
      {reverse ? (
        <>
          {checklist}
          {mediaBlock}
        </>
      ) : (
        <>
          {mediaBlock}
          {checklist}
        </>
      )}
    </div>
  );
}
