import { MediaAnnotations } from "@/components/core/MediaAnnotations";
import { LazyVideo } from "@/components/LazyVideo";
import { SeoPageShell } from "@/components/seo/SeoPageShell";
import { placeholder, seoVideo } from "@/components/seo/media";
import { DataMixSelector } from "@/components/seo/solution/DataMixSelector";
import { OriginTiles } from "@/components/seo/solution/OriginTiles";
import { TaskStrip } from "@/components/seo/solution/TaskStrip";
import { seoHref, type SolutionPage } from "@/lib/seo-pages";

function capitalise(s: string) {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}

/** Join up to three items as "a, b and c". */
function humanList(items: string[]): string {
  const list = items.map((s) => s.trim()).filter(Boolean).slice(0, 3);
  if (list.length === 0) return "";
  if (list.length === 1) return list[0]!;
  if (list.length === 2) return `${list[0]} and ${list[1]}`;
  return `${list[0]}, ${list[1]} and ${list[2]}`;
}

/** Build a section sub from a list, or a neutral name-based fallback when empty. */
function subFrom(
  items: string[],
  build: (list: string) => string,
  fallback: string,
): string {
  const list = humanList(items);
  if (!list) return fallback;
  const body = build(list).trim().replace(/\.+$/, "");
  return `${capitalise(body)}.`;
}

/** Map sheet data-mix labels to live data-type paths when possible. */
function dataTypePath(mix: string): string {
  const key = mix.trim().toLowerCase();
  const aliases: Record<string, string> = {
    "egocentric video": "egocentric-video",
    video: "standard-video",
    "standard video": "standard-video",
    speech: "speech-data",
    "speech data": "speech-data",
    multimodal: "multimodal-data",
    text: "text-datasets",
    images: "image-data",
    image: "image-data",
    "image data": "image-data",
    audio: "audio-recordings",
    handwriting: "handwriting-data",
    ocr: "ocr-document-data",
    "indian language speech": "indian-language-speech",
  };
  const slug =
    aliases[key] ??
    key
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  return `/data-types/${slug}`;
}

const taskTones = ["peach", "mint", "sky", "lilac", "butter"] as const;

function ProblemSplit({ page }: { page: SolutionPage }) {
  const { data } = page;
  const mix0 = data.dataMix[0] ?? "data";
  const mainClip = seoVideo(page.media?.videos?.main);
  const tag = `${capitalise(mix0)} · ${data.buyer}`;

  return (
    <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
      <div className="rounded-3xl bg-peach/60 p-6 ring-1 ring-line sm:p-8">
        <p className="font-mono text-[11px] uppercase tracking-widest text-peach-ink">
          Who it is for
        </p>
        <p className="mt-3 font-display text-2xl font-bold leading-snug tracking-tight text-ink sm:text-3xl">
          {capitalise(data.buyer)}
        </p>
        <p className="mt-4 text-base leading-relaxed text-ink/80 sm:text-lg">
          who {data.problem}
        </p>
      </div>

      <div className="overflow-hidden rounded-3xl ring-1 ring-line">
        <div className="relative aspect-[4/3] bg-sand">
          {mainClip ? (
            <LazyVideo
              src={mainClip.src}
              poster={mainClip.poster}
              className="media-crop h-full w-full object-cover"
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={placeholder(960, 720, "video")}
              alt=""
              className="h-full w-full object-cover"
              loading="lazy"
            />
          )}
          <MediaAnnotations ratio={4 / 3} tag={tag} />
        </div>
      </div>
    </div>
  );
}

export function SolutionTemplate({ page }: { page: SolutionPage }) {
  const { data } = page;
  const name = data.name;
  const mix0 = data.dataMix[0] ?? "data";
  const heroTag = `${capitalise(mix0)} · ${data.buyer}`;

  const taskLinks = page.links.filter((l) => l.href.startsWith("/tasks"));

  const buyer = data.buyer.trim();
  const problem = data.problem.trim();
  const problemSub =
    buyer && problem
      ? capitalise(`for ${buyer} who ${problem}.`)
      : `The problem is agreed per project for ${name}.`;

  const mixSub = subFrom(
    data.dataMix,
    (list) => `${list} for ${buyer || name}`,
    `Data types are agreed per project for ${name}.`,
  );

  const tasksSub = subFrom(
    taskLinks.map((l) => l.label),
    (list) => `${list} for ${name}`,
    `Example tasks are agreed per project for ${name}.`,
  );

  const originSub = subFrom(
    data.relatedCategories.map((c) => c.name),
    (list) => `${list} for ${name}`,
    `Origins are agreed per project for ${name}.`,
  );

  return (
    <SeoPageShell
      page={page}
      eyebrow="Solution"
      tint="peach"
      heroTag={heroTag}
      sections={{
        problem: {
          eyebrow: "Problem",
          tone: "peach",
          sub: problemSub,
          body: <ProblemSplit page={page} />,
        },
        mix: {
          eyebrow: "Data mix",
          tone: "mint",
          sub: mixSub,
          body: (
            <DataMixSelector
              buyer={data.buyer}
              items={data.dataMix.map((label) => ({
                label,
                href: seoHref(dataTypePath(label)),
              }))}
              video={seoVideo(page.media?.videos?.dataMix)}
            />
          ),
        },
        tasks: {
          eyebrow: "Tasks",
          tone: "sky",
          sub: tasksSub,
          body: (
            <TaskStrip
              label="Example tasks"
              items={taskLinks.map((link, i) => ({
                id: link.href,
                title: link.label,
                href: seoHref(link.href),
                tone: taskTones[i % taskTones.length],
              }))}
            />
          ),
        },
        origin: {
          eyebrow: "Origin",
          tone: "lilac",
          sub: originSub,
          body: (
            <OriginTiles
              geo={page.geo}
              images={page.media?.origins}
              tiles={data.relatedCategories.map((cat) => {
                const path = `/data-collection/${cat.slug}`;
                return {
                  name: cat.name,
                  href: seoHref(path),
                };
              })}
            />
          ),
        },
      }}
    />
  );
}
