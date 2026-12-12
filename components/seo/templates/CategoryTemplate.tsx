import Link from "next/link";
import { SeoPageShell } from "@/components/seo/SeoPageShell";
import { placeholder, seoVideo } from "@/components/seo/media";
import { LazyVideo } from "@/components/LazyVideo";
import { MediaAnnotations } from "@/components/core/MediaAnnotations";
import { SplitChecklist } from "@/components/collection/SplitChecklist";
import { EnvironmentsStrip } from "@/components/seo/category/EnvironmentsStrip";
import { EquipmentKit } from "@/components/seo/category/EquipmentKit";
import { QualitySteps } from "@/components/seo/category/QualitySteps";
import { SensitivityMeter } from "@/components/seo/category/SensitivityMeter";
import { ModalityCards } from "@/components/seo/ModalityCards";
import { TaskExplorer } from "@/components/seo/category/TaskExplorer";
import { seoHref, type CategoryPage } from "@/lib/seo-pages";

function capitalise(s: string) {
  if (!s) return s;
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/** Join up to three items as "a, b and c". */
function humanList(items: readonly string[], limit = 3): string {
  const list = items.map((s) => s.trim()).filter(Boolean).slice(0, limit);
  if (list.length === 0) return "";
  if (list.length === 1) return list[0]!;
  if (list.length === 2) return `${list[0]} and ${list[1]}`;
  return `${list[0]}, ${list[1]} and ${list[2]}`;
}

/** Sentence for a section sub, or a neutral page-name fallback when empty. */
function sectionSub(built: string | undefined | null, fallback: string): string {
  const text = (built ?? "").trim().replace(/\.+$/, "");
  if (!text) return capitalise(`${fallback.replace(/\.+$/, "")}.`);
  return capitalise(`${text}.`);
}

const WHERE_GROUPS = [
  { type: "state", label: "States" },
  { type: "region", label: "Regions" },
  { type: "city", label: "Cities" },
] as const;

function WhereChips({ page }: { page: CategoryPage }) {
  const where = page.data.where;
  if (where.length === 0) {
    const india = seoHref("/locations/india");
    return (
      <div className="rounded-3xl bg-sky p-6 ring-1 ring-line sm:p-8">
        <span className="font-mono text-xs text-muted">Coverage</span>
        <p className="mt-3 text-ink">
          {page.geo}
          {india ? (
            <>
              {" · "}
              <Link href={india} className="font-semibold text-accent-deep hover:underline">
                See India coverage →
              </Link>
            </>
          ) : null}
        </p>
      </div>
    );
  }

  const groups = WHERE_GROUPS.map((g) => ({
    ...g,
    items: where.filter((w) => w.type === g.type),
  })).filter((g) => g.items.length > 0);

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
            {group.items.map((w) => {
              const href = seoHref(`/locations/${w.slug}`);
              const pill = (
                <>
                  <span className="font-semibold text-ink">{w.name}</span>
                  <span className="ml-1.5 max-w-[22rem] truncate text-muted">
                    · {w.cluster}
                  </span>
                </>
              );
              const cls =
                "inline-flex max-w-full items-center rounded-full bg-surface px-4 py-2 text-sm ring-1 ring-line";
              return (
                <li key={w.slug} className="max-w-full">
                  {href ? (
                    <Link
                      href={href}
                      className={`${cls} transition-colors hover:bg-sky hover:ring-sky-strong/50 motion-reduce:transition-none`}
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

export function CategoryTemplate({ page }: { page: CategoryPage }) {
  const { data } = page;
  const name = data.name;
  const modality0 = data.modalities[0] ?? page.modalities[0] ?? "video";
  const modalityLabel = capitalise(modality0);
  const heroTag = capitalise(`${modality0} · ${data.name}`);

  const coverItems = [
    { text: capitalise(data.recorded) },
    { text: `Recorded as ${data.modalities.join(", ")}` },
    { text: `In ${data.environments.slice(0, 3).join(", ")}` },
    { text: `${data.tasks.length} tasks listed in this category` },
  ];
  const coverTag = capitalise(`${data.modalities[1] ?? modality0} · ${data.environments[0] ?? data.name}`);

  const taskItems = data.tasks.map((task) => ({
    ...task,
    href: seoHref(`/tasks/${task.key}`),
  }));

  const qualityLayers = [
    {
      title: "Task coverage",
      body: `Which of the ${data.tasks.length} tasks, and how many episodes of each`,
    },
    {
      title: "Capture spec",
      body: `${capitalise(data.modalities.join(", "))} on ${data.equipment.slice(0, 2).join(" or ")}`,
    },
    ...(data.environments.length > 0
      ? [
          {
            title: "Setting coverage",
            body: `Which of the ${data.environments.length} settings, such as ${data.environments.slice(0, 2).join(" and ")}`,
          },
        ]
      : []),
  ];

  const coverClip = seoVideo(page.media?.videos?.cover);

  const recorded = data.recorded.trim();
  const envList = humanList(data.environments);
  const envListShort = humanList(data.environments, 2);
  const coversSub = sectionSub(
    recorded && envListShort
      ? `${recorded}, filmed in ${envListShort}`
      : recorded || (envListShort ? `Filmed in ${envListShort} for ${name}` : ""),
    `Coverage is agreed per project for ${name}`,
  );
  const tasksSub = sectionSub(
    (() => {
      const list = humanList(data.tasks.map((t) => t.name));
      return list ? `${list} in ${name}` : "";
    })(),
    `Tasks are agreed per project for ${name}`,
  );
  const modalitiesSub = sectionSub(
    (() => {
      const list = humanList(data.modalities);
      return list ? `Capture as ${list} for ${name}` : "";
    })(),
    `Modalities are agreed per project for ${name}`,
  );
  const equipmentSub = sectionSub(
    (() => {
      const list = humanList(data.equipment);
      return list ? `${list} used for ${name}` : "";
    })(),
    `Equipment is agreed per project for ${name}`,
  );
  const environmentsSub = sectionSub(
    envList ? `Recording in ${envList}` : "",
    `Settings are agreed per project for ${name}`,
  );
  const consentSub = sectionSub(data.consent, `Consent is agreed per project for ${name}`);
  const qualitySub = sectionSub(
    (() => {
      const list = humanList(data.modalities, 2);
      return list ? `Task mix, ${list} capture and settings for ${name}` : "";
    })(),
    `Quality checks are agreed per project for ${name}`,
  );
  const whereSub = sectionSub(
    (() => {
      const list = humanList(data.where.map((w) => w.name));
      return list ? `Work is concentrated in ${list}` : "";
    })(),
    `Locations are agreed per project for ${name}`,
  );

  return (
    <SeoPageShell
      page={page}
      eyebrow="Data collection category"
      heroTag={heroTag}
      tint="peach"
      sections={{
        covers: {
          eyebrow: "Coverage",
          tone: "peach",
          sub: coversSub,
          body: (
            <SplitChecklist items={coverItems}>
              <div className="relative aspect-[4/3] overflow-hidden">
                {coverClip ? (
                  <LazyVideo
                    src={coverClip.src}
                    poster={coverClip.poster}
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
                <MediaAnnotations ratio={4 / 3} tag={coverTag} />
              </div>
            </SplitChecklist>
          ),
        },
        tasks: {
          eyebrow: "Tasks",
          tone: "mint",
          sub: tasksSub,
          body: (
            <TaskExplorer
              tasks={taskItems}
              mediaTag={modalityLabel}
              categoryName={data.name}
              video={seoVideo(page.media?.videos?.taskExplorer)}
              taskVideos={Object.fromEntries(
                Object.entries(page.media?.videos?.tasks ?? {}).map(([k, v]) => [k, seoVideo(v)!]),
              )}
            />
          ),
        },
        modalities: {
          eyebrow: "Modalities",
          tone: "sky",
          sub: modalitiesSub,
          body: <ModalityCards items={data.modalityInfo} />,
        },
        equipment: {
          eyebrow: "Equipment",
          tone: "lilac",
          sub: equipmentSub,
          body: <EquipmentKit items={data.equipment} />,
        },
        environments: {
          eyebrow: "Environments",
          tone: "butter",
          sub: environmentsSub,
          body: (
            <EnvironmentsStrip
              environments={data.environments}
              tagPrefix={modalityLabel}
              label="Recording environments"
              images={page.media?.environments}
            />
          ),
        },
        consent: {
          eyebrow: "Consent",
          tone: "peach",
          sub: consentSub,
          body: (
            <SensitivityMeter
              sensitivity={data.sensitivity}
              consent={data.consent}
              environments={data.environments}
            />
          ),
        },
        quality: {
          eyebrow: "Quality",
          tone: "mint",
          sub: qualitySub,
          body: <QualitySteps layers={qualityLayers} />,
        },
        where: {
          eyebrow: "Where",
          tone: "sky",
          sub: whereSub,
          body: <WhereChips page={page} />,
        },
      }}
    />
  );
}
