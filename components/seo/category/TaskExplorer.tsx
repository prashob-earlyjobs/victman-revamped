"use client";

import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import Link from "next/link";
import { LazyVideo } from "@/components/LazyVideo";
import { placeholder } from "@/components/seo/media";

export type CategoryTask = {
  key: string;
  name: string;
  businessType: string;
  environment: string;
  href?: string;
};

type Clip = { src: string; poster: string };

type Props = {
  tasks: CategoryTask[];
  /** Annotation chip prefix from page modalities. */
  mediaTag: string;
  /** Chip label when one clip is shared by every task. */
  categoryName: string;
  /** Optional looping clip for the preview panel (same for every task). */
  video?: Clip;
  /** Optional clip per task key; tasks without one show the shared clip. */
  taskVideos?: Record<string, Clip>;
};

/** Fades its children in on mount; keyed by media src so a new clip crossfades over the old one. */
function FadeIn({ children }: { children: ReactNode }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setOn(true));
    return () => cancelAnimationFrame(id);
  }, []);
  return (
    <div
      className={`absolute inset-0 transition-opacity duration-300 motion-reduce:transition-none ${on ? "opacity-100" : "opacity-0"}`}
    >
      {children}
    </div>
  );
}

function TaskExplorerCarousel({
  tasks,
  video,
  taskVideos,
}: {
  tasks: CategoryTask[];
  video?: Clip;
  taskVideos: Record<string, Clip>;
}) {
  // Keep the previous clip underneath while the new one fades in.
  const [layers, setLayers] = useState<Clip[]>(() => {
    const first = (tasks[0] && taskVideos[tasks[0].key]) ?? video;
    return first ? [first] : [];
  });
  const [selectedId, setSelectedId] = useState(tasks[0]?.key ?? "");
  const pillsRef = useRef<HTMLDivElement>(null);

  const selectedIndex = Math.max(
    0,
    tasks.findIndex((t) => t.key === selectedId),
  );
  const selected = tasks[selectedIndex] ?? tasks[0] ?? null;

  const ownClip = selected ? taskVideos[selected.key] : undefined;
  const clip = ownClip ?? video;
  // New clip goes on top and fades in; keep only the one beneath it (state adjusted during render).
  if (clip && layers.at(-1)?.src !== clip.src) {
    setLayers([...layers.slice(-1), clip]);
  }

  function selectAt(index: number, focusPill = false) {
    const task = tasks[index];
    if (!task) return;
    setSelectedId(task.key);
    if (focusPill) {
      requestAnimationFrame(() => {
        const btn = pillsRef.current?.querySelector<HTMLButtonElement>(
          `[data-task-index="${index}"]`,
        );
        btn?.focus();
      });
    }
  }

  function step(dir: -1 | 1, focusPill = false) {
    if (!tasks.length) return;
    const next = (selectedIndex + dir + tasks.length) % tasks.length;
    selectAt(next, focusPill);
  }

  function onPillKeyDown(e: KeyboardEvent<HTMLButtonElement>) {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    step(e.key === "ArrowLeft" ? -1 : 1, true);
  }

  if (!selected) return null;

  return (
    <div>
      <div className="relative">
        <div className="overflow-hidden rounded-3xl bg-ink ring-1 ring-line">
          <div className="relative aspect-[4/3] overflow-hidden md:aspect-[16/9] lg:aspect-[2/1]">
            {clip ? (
              layers.map((l) => (
                <FadeIn key={l.src}>
                  <LazyVideo
                    eager
                    src={l.src}
                    poster={l.poster}
                    className="media-crop h-full w-full object-cover"
                  />
                </FadeIn>
              ))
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

        {tasks.length > 1 ? (
          <div className="absolute right-4 top-4 z-10 flex gap-2">
            <button
              type="button"
              aria-label="Previous task"
              onClick={() => step(-1)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-surface/90 text-ink ring-1 ring-line transition hover:bg-surface motion-reduce:transition-none"
            >
              ←
            </button>
            <button
              type="button"
              aria-label="Next task"
              onClick={() => step(1)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-surface/90 text-ink ring-1 ring-line transition hover:bg-surface motion-reduce:transition-none"
            >
              →
            </button>
          </div>
        ) : null}

        <div className="mt-4 md:w-[26rem] md:max-w-[calc(100%-2rem)] md:absolute md:bottom-4 md:left-4 md:mt-0 md:z-10">
          <div className="flex min-h-[8.5rem] flex-col rounded-2xl bg-surface/95 p-5 shadow-sm ring-1 ring-line backdrop-blur">
            <h3 className="line-clamp-2 font-display text-xl font-bold text-ink">
              {selected.href ? (
                <Link
                  href={selected.href}
                  className="transition-colors hover:text-accent-deep motion-reduce:transition-none"
                >
                  {selected.name}
                </Link>
              ) : (
                selected.name
              )}
            </h3>
            <p className="mt-1 line-clamp-1 text-sm text-muted">
              {selected.businessType} · {selected.environment}
            </p>
            <p className="mt-auto pt-3 text-sm font-semibold text-accent-deep">
              {selected.href ? (
                <Link href={selected.href}>Open task →</Link>
              ) : (
                <span className="text-sm font-medium text-muted">
                  Task page coming soon
                </span>
              )}
            </p>
          </div>
        </div>
      </div>

      <div
        ref={pillsRef}
        className="mt-6 flex flex-wrap gap-2"
        role="group"
        aria-label="Tasks"
      >
        {tasks.map((task, i) => {
          const active = task.key === selected.key;
          return (
            <button
              key={task.key}
              type="button"
              data-task-index={i}
              aria-pressed={active}
              onClick={() => selectAt(i)}
              onKeyDown={onPillKeyDown}
              className={`rounded-full px-4 py-2 text-sm transition motion-reduce:transition-none ${
                active
                  ? "bg-ink text-paper"
                  : "bg-surface text-ink ring-1 ring-line hover:bg-sand"
              }`}
            >
              {task.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function TaskRow({ task }: { task: CategoryTask }) {
  const meta = `${task.businessType} · ${task.environment}`;
  return (
    <>
      {task.href ? (
        <Link
          href={task.href}
          className="text-base font-semibold text-ink transition-colors hover:text-accent-deep motion-reduce:transition-none"
        >
          {task.name} →
        </Link>
      ) : (
        <span className="text-base font-semibold text-ink">{task.name}</span>
      )}
      <p className="mt-0.5 line-clamp-1 text-sm text-muted">{meta}</p>
    </>
  );
}

function TaskExplorerStatic({
  tasks,
  video,
}: {
  tasks: CategoryTask[];
  video?: Clip;
}) {
  if (!tasks.length) return null;

  const many = tasks.length > 8;

  const media = (
    <div className="overflow-hidden rounded-3xl bg-ink ring-1 ring-line">
      <div className="relative aspect-[4/3] overflow-hidden">
        {video ? (
          <LazyVideo
            eager
            src={video.src}
            poster={video.poster}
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
  );

  const list = many ? (
    <ul className="grid gap-2 md:grid-cols-2">
      {tasks.map((task) => (
        <li
          key={task.key}
          className="rounded-3xl bg-surface px-5 py-4 ring-1 ring-line"
        >
          <TaskRow task={task} />
        </li>
      ))}
    </ul>
  ) : (
    <ul className="divide-y divide-line rounded-3xl bg-surface ring-1 ring-line">
      {tasks.map((task) => (
        <li key={task.key} className="px-5 py-4">
          <TaskRow task={task} />
        </li>
      ))}
    </ul>
  );

  if (many) {
    return (
      <div className="space-y-8">
        {media}
        {list}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8 lg:grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-start">
      {media}
      {list}
    </div>
  );
}

export function TaskExplorer({
  tasks,
  video,
  taskVideos = {},
}: Props) {
  const distinctMedia = tasks.filter((t) => taskVideos[t.key]).length;

  if (distinctMedia >= 2) {
    return (
      <TaskExplorerCarousel
        tasks={tasks}
        video={video}
        taskVideos={taskVideos}
      />
    );
  }

  return <TaskExplorerStatic tasks={tasks} video={video} />;
}
