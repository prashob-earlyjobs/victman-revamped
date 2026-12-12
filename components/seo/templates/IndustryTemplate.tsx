import { BuildsSplit } from "@/components/seo/industry/BuildsSplit";
import { GoalStack } from "@/components/seo/industry/GoalStack";
import { IndustryTaskExplorer } from "@/components/seo/industry/IndustryTaskExplorer";
import { SensitivityMeter } from "@/components/seo/category/SensitivityMeter";
import { ModalityCards } from "@/components/seo/ModalityCards";
import { SeoPageShell } from "@/components/seo/SeoPageShell";
import { seoVideo } from "@/components/seo/media";
import { seoHref, type IndustryPage } from "@/lib/seo-pages";

function capitalise(s: string) {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}

/** Join up to three items as "a, b and c". */
function humanList(items: string[]): string {
  const xs = items.map((s) => s.trim()).filter(Boolean).slice(0, 3);
  if (xs.length === 0) return "";
  if (xs.length === 1) return xs[0] ?? "";
  if (xs.length === 2) return `${xs[0]} and ${xs[1]}`;
  return `${xs[0]}, ${xs[1]} and ${xs[2]}`;
}

function wordCount(s: string): number {
  return s.trim().split(/\s+/).filter(Boolean).length;
}

/** Candidates that pad a short base with the page name without inventing claims. */
function withNamePads(base: string, name: string): string[] {
  return [
    base,
    `${base} in ${name}`,
    `${base} on ${name} projects`,
    `${base} set out for ${name}`,
  ];
}

/** Fit a phrase into one 8–22 word sentence, padding with the page name when short. */
function tryPhrase(phrase: string | undefined | null, name: string): string | null {
  const raw = phrase?.trim().replace(/\.$/, "");
  if (!raw) return null;
  for (const sentence of withNamePads(capitalise(raw), name)) {
    const n = wordCount(sentence);
    if (n >= 8 && n <= 22) return `${sentence}.`;
  }
  return null;
}

/** Fit a name list into one 8–22 word sentence; try 3→1 items. */
function tryList(items: string[], name: string): string | null {
  const cleaned = items.map((s) => s.trim()).filter(Boolean);
  for (let n = Math.min(3, cleaned.length); n >= 1; n--) {
    const list = humanList(cleaned.slice(0, n));
    if (!list) continue;
    for (const sentence of withNamePads(capitalise(list), name)) {
      const w = wordCount(sentence);
      if (w >= 8 && w <= 22) return `${sentence}.`;
    }
  }
  return null;
}

function sectionSub(primary: string | null, fallback: string): string {
  return primary ?? fallback;
}

export function IndustryTemplate({ page }: { page: IndustryPage }) {
  const { data } = page;
  const name = data.name;
  const heroModality = data.modalities[0] ?? page.modalities[0] ?? "Video";
  // builds uses media.image; tasks may use a dedicated clip only — never reuse image/hero.
  const taskClip = seoVideo(page.media?.videos?.taskExplorer);

  const buildsSub = sectionSub(
    tryPhrase(data.indiaContext, name) ??
      tryList(
        data.relatedCategories.map((c) => c.name),
        name,
      ),
    `Settings are agreed per project for ${name}.`,
  );
  const tasksSub = sectionSub(
    tryList(
      data.tasks.map((t) => t.name),
      name,
    ),
    `Scoped work for ${name} is agreed per project.`,
  );
  const modalitiesSub = sectionSub(
    tryList(
      data.modalityInfo.map((m) => m.name),
      name,
    ) ?? tryList(data.modalities, name),
    `Capture formats for ${name} are agreed per project.`,
  );
  const consentSub = sectionSub(
    tryPhrase(data.consent, name),
    `Consent terms for ${name} are agreed per project.`,
  );
  const goalsSub = sectionSub(
    tryList(data.goals, name) ?? tryPhrase(data.buyersBuild, name),
    `Aims for ${name} are agreed per project.`,
  );

  return (
    <SeoPageShell
      page={page}
      eyebrow="Industry"
      tint="sky"
      heroTag={`${capitalise(heroModality)} · ${data.name}`}
      sections={{
        builds: {
          eyebrow: "Builds",
          tone: "sky",
          sub: buildsSub,
          body: <BuildsSplit page={page} />,
        },
        tasks: {
          eyebrow: "Tasks",
          tone: "mint",
          sub: tasksSub,
          body: (
            <IndustryTaskExplorer
              categories={data.relatedCategories}
              tasks={data.tasks.map((t) => ({
                ...t,
                href: seoHref(`/tasks/${t.key}`),
              }))}
              video={taskClip}
            />
          ),
        },
        modalities: {
          eyebrow: "Modalities",
          tone: "lilac",
          sub: modalitiesSub,
          body: <ModalityCards items={data.modalityInfo} />,
        },
        consent: {
          eyebrow: "Permissions",
          tone: "butter",
          sub: consentSub,
          body: (
            <SensitivityMeter
              sensitivity={data.sensitivity}
              consent={data.consent}
            />
          ),
        },
        goals: {
          eyebrow: "Goals",
          tone: "peach",
          sub: goalsSub,
          body: <GoalStack text={data.buyersBuild} />,
        },
      }}
    />
  );
}
