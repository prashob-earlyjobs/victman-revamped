import Link from "next/link";
import { MediaAnnotations } from "@/components/core/MediaAnnotations";
import { LazyVideo } from "@/components/LazyVideo";
import { SplitChecklist } from "@/components/collection/SplitChecklist";
import { RigSelector } from "@/components/seo/data-type/RigSelector";
import { RecordingTypes } from "@/components/seo/data-type/RecordingTypes";
import { RecruitedPlaces } from "@/components/seo/data-type/RecruitedPlaces";
import { placeholder, seoVideo } from "@/components/seo/media";
import { SeoPageShell } from "@/components/seo/SeoPageShell";
import { seoHref, type DataTypePage } from "@/lib/seo-pages";

function capitalise(s: string) {
  if (!s) return s;
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function humanList(items: string[], max = 3): string | null {
  const list = items.map((s) => s.trim()).filter(Boolean).slice(0, max);
  if (list.length === 0) return null;
  if (list.length === 1) return list[0]!;
  if (list.length === 2) return `${list[0]} and ${list[1]}`;
  return `${list[0]}, ${list[1]} and ${list[2]}`;
}

function wordCount(s: string) {
  return s.trim().split(/\s+/).filter(Boolean).length;
}

/** Build a one-sentence sub from names/phrases; fall back when the list is empty. */
function sectionSub(
  items: string[],
  wrap: (listed: string) => string,
  fallback: string,
): string {
  let closest: string | null = null;
  let closestDist = Infinity;
  for (const max of [3, 2, 1] as const) {
    const listed = humanList(items, max);
    if (!listed) break;
    const sentence = capitalise(`${wrap(listed).replace(/\.$/, "")}.`);
    const n = wordCount(sentence);
    if (n >= 8 && n <= 22) return sentence;
    const dist = n < 8 ? 8 - n : n - 22;
    if (dist < closestDist) {
      closestDist = dist;
      closest = sentence;
    }
  }
  if (closest) return closest;
  return capitalise(`${fallback.replace(/\.$/, "")}.`);
}

function mediaKindFor(name: string): "img" | "video" {
  return /video/i.test(name) ? "video" : "img";
}

function deliveryChip(delivery: string): string {
  return delivery.split(/\s+/)[0] ?? delivery;
}

function capabilitySub(page: DataTypePage): string {
  const name = page.data.name;
  const cap = page.capability.trim();
  const del = deliveryChip(page.data.delivery);
  if (cap && del) {
    const withFormat = capitalise(
      `${cap} for ${name}, delivered as ${del}.`,
    );
    if (wordCount(withFormat) >= 8 && wordCount(withFormat) <= 22) {
      return withFormat;
    }
  }
  if (cap) {
    const status = capitalise(
      `${cap} collection status for ${name} on this page.`,
    );
    if (wordCount(status) >= 8 && wordCount(status) <= 22) return status;
  }
  return capitalise(`Status is agreed per project for ${name}.`);
}

function SoftChip({
  href,
  label,
  tone = "surface",
}: {
  href?: string;
  label: string;
  tone?: "surface" | "lilac" | "sand";
}) {
  const live = href ? seoHref(href) : undefined;
  const toneClass =
    tone === "lilac" ? "bg-lilac/40" : tone === "sand" ? "bg-sand" : "bg-surface";
  const className = `inline-flex items-center rounded-full ${toneClass} px-4 py-2 text-sm font-medium text-ink ring-1 ring-line`;

  if (live) {
    return (
      <Link
        href={live}
        className={`${className} transition-colors hover:bg-sky hover:ring-sky-strong/50 motion-reduce:transition-none`}
      >
        {label}
      </Link>
    );
  }

  return <span className={className}>{label}</span>;
}

function SpecPanel({ page }: { page: DataTypePage }) {
  const { data } = page;
  const kind = mediaKindFor(data.name);
  const mainClip = seoVideo(page.media?.videos?.main);
  const items = [
    ...data.spec.map((item) => ({ text: capitalise(item) })),
    { text: `Delivered as ${data.delivery}` },
  ];
  const coverTag = `${data.name} · ${deliveryChip(data.delivery)}`;

  return (
    <SplitChecklist items={items}>
      <div className="relative aspect-[4/3] overflow-hidden">
        {mainClip ? (
          <LazyVideo
            src={mainClip.src}
            poster={mainClip.poster}
            className="media-crop h-full w-full object-cover"
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={placeholder(960, 720, kind)}
            alt=""
            className="h-full w-full object-cover"
            loading="lazy"
          />
        )}
        <MediaAnnotations ratio={4 / 3} tag={coverTag} />
      </div>
    </SplitChecklist>
  );
}

function CapabilityStrip({ page }: { page: DataTypePage }) {
  const custom = page.capability.toLowerCase() === "custom";
  const planned = page.capability.toLowerCase() === "planned";

  return (
    <div className="overflow-hidden rounded-3xl bg-surface ring-1 ring-line md:flex md:items-stretch">
      <div className="bg-mint/50 p-6 sm:p-8 md:w-[16rem] md:shrink-0">
        <span className="font-mono text-[11px] uppercase tracking-widest text-muted">
          Status
        </span>
        <h3 className="mt-2 font-display text-2xl font-bold text-ink">
          {page.capability}
        </h3>
      </div>
      <div className="flex min-h-[7rem] flex-1 flex-col justify-center border-t border-line p-6 sm:p-8 md:border-l md:border-t-0">
        <p className="text-ink">
          {custom
            ? "Collected per project to your specification."
            : planned
              ? "On the collection roadmap."
              : page.capability}
        </p>
        <p className="mt-2 line-clamp-2 text-sm text-muted">
          Delivered as {page.data.delivery}
        </p>
      </div>
    </div>
  );
}

function UsedByChips({ page }: { page: DataTypePage }) {
  if (page.data.usedBy.length > 0) {
    return (
      <ul className="flex flex-wrap gap-2" aria-label="Categories">
        {page.data.usedBy.map((ref) => {
          const href = seoHref(`/data-collection/${ref.slug}`);
          const cls =
            "inline-flex max-w-full items-center rounded-full bg-surface px-4 py-2 text-sm ring-1 ring-line";
          return (
            <li key={ref.slug} className="max-w-full">
              {href ? (
                <Link
                  href={href}
                  className={`${cls} transition-colors hover:bg-butter hover:ring-butter-strong/50 motion-reduce:transition-none`}
                >
                  <span className="font-semibold text-ink">{ref.name}</span>
                </Link>
              ) : (
                <span className={cls}>
                  <span className="font-semibold text-ink">{ref.name}</span>
                </span>
              )}
            </li>
          );
        })}
      </ul>
    );
  }

  return (
    <div className="rounded-3xl bg-butter/60 p-6 ring-1 ring-line sm:p-8">
      <span className="font-mono text-xs uppercase tracking-widest text-muted">
        Modalities
      </span>
      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Modalities">
        {page.modalities.map((m) => (
          <li key={m}>
            <SoftChip label={capitalise(m)} tone="sand" />
          </li>
        ))}
      </ul>
    </div>
  );
}

function LanguageCoverage({ page }: { page: DataTypePage }) {
  const chips =
    page.secondaryKeywords.length > 0
      ? page.secondaryKeywords
      : page.data.language
        ? [page.data.language]
        : page.data.spec;

  return (
    <div className="rounded-3xl bg-sand/80 p-6 ring-1 ring-line sm:p-8">
      <span className="font-mono text-xs uppercase tracking-widest text-muted">
        {page.data.language ? page.data.language : "Coverage"}
      </span>
      <ul className="mt-4 flex flex-wrap gap-2.5">
        {chips.map((chip) => (
          <li key={chip}>
            <SoftChip label={capitalise(chip)} tone="lilac" />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function DataTypeTemplate({ page }: { page: DataTypePage }) {
  const { data } = page;
  const name = data.name;
  const kind = mediaKindFor(name);
  const heroTag = `${name} · ${deliveryChip(data.delivery)}`;
  const recordingItems =
    data.spec.length > 0 ? data.spec : page.secondaryKeywords;
  const languageChips =
    page.secondaryKeywords.length > 0
      ? page.secondaryKeywords
      : data.language
        ? [data.language]
        : data.spec;

  return (
    <SeoPageShell
      page={page}
      eyebrow="Data type"
      tint="lilac"
      heroTag={heroTag}
      sections={{
        spec: {
          eyebrow: "Spec sheet",
          tone: "lilac",
          sub: sectionSub(
            data.spec,
            (listed) => `${listed} for ${name}`,
            `Details are agreed per project for ${name}`,
          ),
          body: <SpecPanel page={page} />,
        },
        capability: {
          eyebrow: "Capability",
          tone: "mint",
          sub: capabilitySub(page),
          body: <CapabilityStrip page={page} />,
        },
        methodology: {
          eyebrow: "Recording rig",
          tone: "sky",
          sub: sectionSub(
            data.equipment,
            (listed) => `${listed} used when capturing ${name}`,
            `Equipment is agreed per project for ${name}`,
          ),
          body: (
            <RigSelector
              equipment={data.equipment}
              name={name}
              mediaKind={kind}
              video={seoVideo(page.media?.videos?.rig)}
            />
          ),
        },
        usedBy: {
          eyebrow: "Used by",
          tone: "butter",
          sub: sectionSub(
            data.usedBy.map((ref) => ref.name),
            (listed) => `${listed} commonly use ${name}`,
            `Categories are agreed per project for ${name}`,
          ),
          body: <UsedByChips page={page} />,
        },
        languages: {
          eyebrow: "Languages",
          tone: "lilac",
          sub: sectionSub(
            languageChips,
            (listed) => `${listed} for ${name} on this page`,
            `Coverage is agreed per project for ${name}`,
          ),
          body: <LanguageCoverage page={page} />,
        },
        recordingTypes: {
          eyebrow: "Recording types",
          tone: "peach",
          sub: sectionSub(
            recordingItems,
            (listed) => `${name} covers ${listed}`,
            `Options are agreed per project for ${name}`,
          ),
          body: (
            <RecordingTypes items={recordingItems} context={name} />
          ),
        },
        recruited: {
          eyebrow: "Recruitment",
          tone: "mint",
          sub: sectionSub(
            data.recruitedIn.map((place) => place.name),
            (listed) => `${listed} among places for ${name} recruitment`,
            `Places are agreed per project for ${name}`,
          ),
          body: <RecruitedPlaces page={page} />,
        },
      }}
    />
  );
}
