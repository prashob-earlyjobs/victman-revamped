import { ClusterPicker } from "@/components/seo/location/ClusterPicker";
import { CoveragePanel } from "@/components/seo/location/CoveragePanel";
import { SpeechLanguages } from "@/components/seo/location/SpeechLanguages";
import { TaskTiles } from "@/components/seo/location/TaskTiles";
import { SeoPageShell } from "@/components/seo/SeoPageShell";
import { type LocationPage } from "@/lib/seo-pages";

function capitalise(value: string) {
  if (!value) return "Location";
  return value.charAt(0).toUpperCase() + value.slice(1);
}

/** Join up to three names as "a, b and c". */
function humanList(items: string[], max = 3): string | null {
  const list = items.map((s) => s.trim()).filter(Boolean).slice(0, max);
  if (list.length === 0) return null;
  if (list.length === 1) return list[0];
  if (list.length === 2) return `${list[0]} and ${list[1]}`;
  return `${list[0]}, ${list[1]} and ${list[2]}`;
}

function sectionSub(
  items: string[],
  whenPresent: (joined: string) => string,
  fallback: string,
): string {
  const joined = humanList(items);
  if (!joined) return fallback;
  return capitalise(whenPresent(joined));
}

export function LocationTemplate({ page }: { page: LocationPage }) {
  const { data } = page;
  const name = data.name;
  const eyebrow = capitalise(data.type || "Location");
  const heroTag = `${data.name} · ${data.clusters[0] ?? "field capture"}`;

  const taskLinks = page.links.filter(
    (link) =>
      link.href.startsWith("/data-collection") ||
      link.href.startsWith("/tasks"),
  );

  const clusterSub = sectionSub(
    data.clusters,
    (list) => `${list} as industry focus for ${name}.`,
    `Industry focus is agreed per project for ${name}.`,
  );
  const languageSub = sectionSub(
    data.languages,
    (list) => `${list} for speech projects scoped in ${name}.`,
    `Languages are agreed per project for ${name}.`,
  );
  const taskSub = sectionSub(
    taskLinks.map((link) => link.label),
    (list) => `${list} suited to ${name}.`,
    `Tasks are agreed per project for ${name}.`,
  );
  const coverageSub = sectionSub(
    data.children.map((child) => child.name),
    (list) => `${list} as linked places for ${name}.`,
    `Partner places are agreed per project for ${name}.`,
  );

  return (
    <SeoPageShell
      page={page}
      eyebrow={eyebrow}
      heroTag={heroTag}
      tint="butter"
      sections={{
        clusters: {
          eyebrow: "Clusters",
          tone: "butter",
          sub: clusterSub,
          body: (
            <ClusterPicker
              clusters={data.clusters}
              locationName={data.name}
              image={page.media?.cluster}
            />
          ),
        },
        languages: {
          eyebrow: "Speech",
          tone: "sky",
          sub: languageSub,
          body: (
            <SpeechLanguages
              languages={data.languages}
              locationName={data.name}
            />
          ),
        },
        tasks: {
          eyebrow: "Tasks",
          tone: "mint",
          sub: taskSub,
          body: (
            <TaskTiles
              links={taskLinks}
              locationName={data.name}
              images={page.media?.tasks}
            />
          ),
        },
        coverage: {
          eyebrow: "Coverage",
          tone: "lilac",
          sub: coverageSub,
          body: <CoveragePanel page={page} />,
        },
      }}
    />
  );
}
