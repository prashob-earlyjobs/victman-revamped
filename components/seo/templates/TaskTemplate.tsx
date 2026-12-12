import Link from "next/link";
import { SeoPageShell } from "@/components/seo/SeoPageShell";
import { placeholder, seoVideo } from "@/components/seo/media";
import { LazyVideo } from "@/components/LazyVideo";
import { QualitySteps } from "@/components/seo/category/QualitySteps";
import { SensitivityMeter } from "@/components/seo/category/SensitivityMeter";
import { ModalityPanel } from "@/components/seo/task/ModalityPanel";
import { ObjectsFrame } from "@/components/seo/task/ObjectsFrame";
import { ProtocolSteps } from "@/components/seo/task/ProtocolSteps";
import { VariationGroups } from "@/components/seo/task/VariationGroups";
import { seoHref, type TaskPage } from "@/lib/seo-pages";

function capitalise(s: string) {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}

/** Oxford-less list: "a, b and c", capped at three items. */
function humanList(items: string[], limit = 3): string {
  const list = items.map((s) => s.trim()).filter(Boolean).slice(0, limit);
  if (list.length === 0) return "";
  if (list.length === 1) return list[0]!;
  if (list.length === 2) return `${list[0]} and ${list[1]}`;
  return `${list[0]}, ${list[1]} and ${list[2]}`;
}

function wordCount(s: string) {
  return s.trim().split(/\s+/).filter(Boolean).length;
}

/** Prefer a built sentence (8+ words); otherwise a neutral per-project fallback that still names the page. */
function sectionSub(body: string, fallback: string): string {
  const text = body.replace(/\s+/g, " ").trim().replace(/\.$/, "");
  const usable = text && wordCount(text) >= 8 ? text : "";
  const out = usable || fallback.replace(/\s+/g, " ").trim().replace(/\.$/, "");
  return capitalise(`${out}.`);
}

/** Resolve a live data-type path for a modality label, stripping leading adjectives if needed. */
function modalityHref(modality: string): string | undefined {
  const parts = modality.toLowerCase().replace(/\s+/g, "-").split("-");
  for (let start = 0; start < parts.length; start++) {
    const path = `/data-types/${parts.slice(start).join("-")}`;
    const href = seoHref(path);
    if (href) return href;
  }
  return undefined;
}

function isPending(value: string) {
  return value.toUpperCase().startsWith("PENDING");
}

export function TaskTemplate({ page }: { page: TaskPage }) {
  const { data } = page;
  const modality0 = page.modalities[0] ?? "";
  const mediaTag = capitalise(`${modality0} · ${data.name.toLowerCase()}`);
  const heroTag = mediaTag;
  const categoryHref = seoHref(`/data-collection/${data.category.slug}`);

  const modalityItems = page.modalities.map((m) => ({
    label: m,
    href: modalityHref(m),
  }));

  const variationGroups = [
    {
      label: "Setting",
      items: [
        { name: data.businessType },
        { name: data.environment },
      ].filter((i) => i.name),
    },
    {
      label: "Kit",
      items: data.equipment.map((e) => ({ name: e })),
    },
    {
      label: "Formats",
      items: page.modalities.map((m) => ({
        name: m,
        href: modalityHref(m),
      })),
    },
  ];

  const qualityLayers = [
    ...(data.steps.length > 0
      ? [
          {
            title: "Episode coverage",
            body: `Full run: ${data.steps.map(capitalise).join(", ")}`,
          },
        ]
      : []),
    ...(data.objects.length > 0
      ? [
          {
            title: "In frame",
            body: data.objects.map(capitalise).join(", "),
          },
        ]
      : []),
    {
      title: "Capture note",
      body: data.captureNote,
    },
  ];

  const sourceRefBits =
    data.sourceRef &&
    !isPending(data.sourceRef.category) &&
    !isPending(data.sourceRef.task)
      ? data.sourceRef
      : null;

  const mainClip = seoVideo(page.media?.videos?.main);
  const modalityClip = seoVideo(page.media?.videos?.modality);

  const name = data.name;
  const stepsBit = humanList(data.steps);
  const objectsBit = humanList(data.objects);
  const equipmentBit = humanList(data.equipment);
  const modalitiesBit = humanList(page.modalities);

  const involvesSub = sectionSub(
    (() => {
      if (stepsBit && data.businessType) {
        const base = `${stepsBit} in ${data.businessType.toLowerCase()} settings`;
        if (wordCount(base) > 22) return stepsBit;
        if (wordCount(base) >= 8 || !data.environment) return base;
        const withPlace = `${base} at ${data.environment}`;
        return wordCount(withPlace) <= 22 ? withPlace : base;
      }
      if (stepsBit && data.environment) {
        const atEnv = `${stepsBit} at ${data.environment}`;
        return wordCount(atEnv) <= 22 ? atEnv : stepsBit;
      }
      if (stepsBit) return `${stepsBit} for ${name}`;
      if (data.businessType && data.environment) {
        return `${name} in ${data.businessType.toLowerCase()} settings at ${data.environment}`;
      }
      if (data.businessType) {
        return `${name} in ${data.businessType.toLowerCase()} settings`;
      }
      return "";
    })(),
    `Activity details are agreed per project for ${name}`,
  );

  const whySub = sectionSub(
    (() => {
      const note = data.captureNote.trim();
      if (!note) {
        return data.category.name
          ? `Buyer focus for ${name} under ${data.category.name}`
          : "";
      }
      if (wordCount(note) >= 8) return note;
      if (data.businessType) {
        const padded = `${note} for ${name} in ${data.businessType.toLowerCase()} settings`;
        if (wordCount(padded) <= 22) return padded;
      }
      const withName = `${note} for ${name}`;
      return wordCount(withName) <= 22 ? withName : note;
    })(),
    `Buyer focus is agreed per project for ${name}`,
  );

  const captureSub = sectionSub(
    (() => {
      if (!modalitiesBit) return "";
      const withCat = data.category.name
        ? `${name} capture uses ${modalitiesBit} under ${data.category.name}`
        : "";
      if (withCat && wordCount(withCat) <= 22) return withCat;
      const core = `${name} capture uses ${modalitiesBit}`;
      return wordCount(core) <= 22 ? core : modalitiesBit;
    })(),
    `Capture formats are agreed per project for ${name}`,
  );

  const protocolSub = sectionSub(
    (() => {
      if (!stepsBit) return "";
      const ordered = `Ordered as ${stepsBit} for ${name}`;
      if (wordCount(ordered) <= 22) return ordered;
      const short = `Ordered as ${stepsBit}`;
      return wordCount(short) <= 22 ? short : stepsBit;
    })(),
    `Protocol steps are agreed per project for ${name}`,
  );

  const objectsSub = sectionSub(
    (() => {
      if (!objectsBit) return "";
      const full = `${objectsBit} visible during ${name}`;
      return wordCount(full) <= 22 ? full : `${objectsBit} in frame`;
    })(),
    `Objects in frame are agreed per project for ${name}`,
  );

  const variationsSub = sectionSub(
    (() => {
      if (equipmentBit && data.environment) {
        const full = `${equipmentBit} across ${data.environment} setups for ${name}`;
        if (wordCount(full) <= 22) return full;
        const mid = `${equipmentBit} across ${data.environment} setups`;
        if (wordCount(mid) <= 22) return mid;
      }
      if (equipmentBit) {
        const kit = `${equipmentBit} for ${name}`;
        return wordCount(kit) <= 22 ? kit : equipmentBit;
      }
      if (data.businessType && data.environment) {
        return `${data.businessType} and ${data.environment} variations for ${name}`;
      }
      return "";
    })(),
    `Variation details are agreed per project for ${name}`,
  );

  const qualitySub = sectionSub(
    (() => {
      const layers: string[] = [];
      if (data.steps.length) layers.push("episode coverage");
      if (data.objects.length) layers.push("in-frame tools");
      if (data.captureNote) layers.push("capture notes");
      return layers.length ? `${humanList(layers)} for ${name}` : "";
    })(),
    `Quality checks are agreed per project for ${name}`,
  );

  const consentSub = sectionSub(
    (() => {
      if (!data.consent) return "";
      const base = data.consent.replace(/\.$/, "");
      const withName = `${base} for ${name}`;
      if (wordCount(withName) <= 22) return withName;
      if (data.environment) {
        const atPlace = `Permissions for ${name} at ${data.environment}`;
        if (wordCount(atPlace) <= 22) return atPlace;
      }
      return base;
    })(),
    `Permissions are agreed per project for ${name}`,
  );

  const sourceSub = sectionSub(
    (() => {
      if (sourceRefBits && data.source) {
        const listed = `${data.source} catalogue lists ${sourceRefBits.task} under ${sourceRefBits.category}`;
        if (wordCount(listed) <= 22) return listed;
        return `${data.source} catalogue entry for ${sourceRefBits.task}`;
      }
      if (data.source) return `${data.source} catalogue reference for ${name} collection`;
      return "";
    })(),
    `Source details are agreed per project for ${name}`,
  );

  return (
    <SeoPageShell
      page={page}
      eyebrow="Task"
      tint="mint"
      heroTag={heroTag}
      sections={{
        involves: {
          eyebrow: "Activity",
          tone: "mint",
          sub: involvesSub,
          body: (
            <div className="relative">
              <div className="overflow-hidden rounded-3xl bg-ink ring-1 ring-line">
                <div className="relative aspect-[4/3] overflow-hidden md:aspect-[16/9] lg:aspect-[2/1]">
                  {mainClip ? (
                    <LazyVideo
                      src={mainClip.src}
                      poster={mainClip.poster}
                      className="media-crop h-full w-full object-cover"
                    />
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={placeholder(1600, 900, "video")}
                      alt=""
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  )}
                </div>
              </div>

              <div className="mt-4 md:absolute md:bottom-4 md:left-4 md:z-10 md:mt-0 md:w-[26rem] md:max-w-[calc(100%-2rem)]">
                <div className="flex min-h-[8.5rem] flex-col rounded-2xl bg-surface/95 p-5 shadow-sm ring-1 ring-line backdrop-blur">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-muted">
                    Setting
                  </span>
                  <h3 className="mt-1 line-clamp-2 font-display text-xl font-bold text-ink">
                    {capitalise(data.environment)}
                  </h3>
                  <p className="mt-1 line-clamp-1 text-sm text-muted">
                    {data.businessType}
                  </p>
                  {data.steps.length > 0 ? (
                    <p className="mt-auto line-clamp-2 pt-3 text-sm text-ink">
                      {data.steps.map(capitalise).join(" · ")}
                    </p>
                  ) : null}
                </div>
              </div>
            </div>
          ),
        },
        why: {
          eyebrow: "Buyer angle",
          tone: "peach",
          sub: whySub,
          body: (
            <figure className="rounded-3xl bg-sand px-6 py-8 ring-1 ring-line sm:px-10 sm:py-12">
              <blockquote className="max-w-3xl font-display text-2xl font-bold leading-snug tracking-tight text-ink sm:text-3xl">
                {data.captureNote}
              </blockquote>
              <figcaption className="mt-6 max-w-2xl text-base leading-relaxed text-muted">
                Recorded in real {data.businessType.toLowerCase()} settings
                {data.environment ? `: ${data.environment}` : ""}.
              </figcaption>
              <p className="mt-8 text-sm text-muted">
                Category ·{" "}
                {categoryHref ? (
                  <Link
                    href={categoryHref}
                    className="font-semibold text-accent-deep hover:underline"
                  >
                    {data.category.name}
                  </Link>
                ) : (
                  <span className="font-semibold text-ink">
                    {data.category.name}
                  </span>
                )}
              </p>
            </figure>
          ),
        },
        capture: {
          eyebrow: "Modalities",
          tone: "sky",
          sub: captureSub,
          body: (
            <ModalityPanel
              items={modalityItems}
              video={modalityClip}
              mediaTag={mediaTag}
            />
          ),
        },
        protocol: {
          eyebrow: "Protocol",
          tone: "lilac",
          sub: protocolSub,
          body: <ProtocolSteps steps={data.steps} />,
        },
        objects: {
          eyebrow: "In frame",
          tone: "butter",
          sub: objectsSub,
          body: (
            <ObjectsFrame
              objects={data.objects}
              tag={capitalise(`In frame · ${data.name.toLowerCase()}`)}
              src={page.media?.objects}
            />
          ),
        },
        variations: {
          eyebrow: "Variations",
          tone: "mint",
          sub: variationsSub,
          body: <VariationGroups groups={variationGroups} />,
        },
        quality: {
          eyebrow: "Quality",
          tone: "peach",
          sub: qualitySub,
          body: <QualitySteps layers={qualityLayers} />,
        },
        consent: {
          eyebrow: "Permissions",
          tone: "sky",
          sub: consentSub,
          body: (
            <SensitivityMeter
              sensitivity={data.sensitivity}
              consent={data.consent}
              environments={[data.environment]}
            />
          ),
        },
        source: {
          eyebrow: "Source",
          tone: "lilac",
          sub: sourceSub,
          body: (
            <div className="flex flex-wrap items-baseline gap-x-8 gap-y-4 rounded-3xl bg-sand px-6 py-5 ring-1 ring-line sm:px-8">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-widest text-muted">
                  Catalogue
                </span>
                <p className="mt-1 font-display text-lg font-bold text-ink">
                  {data.source}
                </p>
              </div>
              {sourceRefBits ? (
                <>
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-widest text-muted">
                      Category
                    </span>
                    <p className="mt-1 text-sm text-ink">
                      {sourceRefBits.category}
                    </p>
                  </div>
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-widest text-muted">
                      Task
                    </span>
                    <p className="mt-1 text-sm text-ink">{sourceRefBits.task}</p>
                  </div>
                </>
              ) : (
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-widest text-muted">
                    Task
                  </span>
                  <p className="mt-1 text-sm text-ink">{data.name}</p>
                </div>
              )}
            </div>
          ),
        },
      }}
    />
  );
}
