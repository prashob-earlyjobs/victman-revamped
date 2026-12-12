"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { DeskCapture } from "@/components/core/DeskCapture";
import { MediaAnnotations } from "@/components/core/MediaAnnotations";
import { LazyVideo } from "@/components/LazyVideo";
import { mediaUrl } from "@/lib/media";

type CaptureTabId = "egocentric" | "exocentric" | "physical" | "desk";

type CaptureTab = {
  id: CaptureTabId;
  label: string;
  line: string;
  bullets: [{ label: string; value: string }, { label: string; value: string }, { label: string; value: string }];
  sample: [{ key: string; value: string }, { key: string; value: string }, { key: string; value: string }, { key: string; value: string }];
};

const TABS: CaptureTab[] = [
  {
    id: "egocentric",
    label: "Egocentric",
    line: "First-person video from head or chest mounts while people do real work.",
    bullets: [
      { label: "What is recorded", value: "POV video, audio, optional hand pose" },
      { label: "Typical rig", value: "Head-mounted or chest camera" },
      { label: "Output", value: "MP4 + pose JSON" },
    ],
    sample: [
      { key: "View", value: "Egocentric" },
      { key: "Task", value: "Wood planing" },
      { key: "Resolution", value: "1080p" },
      { key: "FPS", value: "30 fps" },
    ],
  },
  {
    id: "exocentric",
    label: "Exocentric",
    line: "Fixed and multi-view cameras recording the whole scene.",
    bullets: [
      { label: "What is recorded", value: "Wide-angle scene video and ambient audio" },
      { label: "Typical rig", value: "Tripod or wall-mounted multi-view" },
      { label: "Output", value: "Synced MP4 streams" },
    ],
    sample: [
      { key: "View", value: "Exocentric" },
      { key: "Task", value: "Pottery at the wheel" },
      { key: "Resolution", value: "1080p" },
      { key: "FPS", value: "30 fps" },
    ],
  },
  {
    id: "physical",
    label: "Physical AI",
    line: "Demonstrations and hand-object interaction for robot learning.",
    bullets: [
      { label: "What is recorded", value: "Hand-object video with pose tracks" },
      { label: "Typical rig", value: "POV cam + optional teleop kit" },
      { label: "Output", value: "MP4 + keypoints" },
    ],
    sample: [
      { key: "View", value: "Egocentric" },
      { key: "Task", value: "Soldering joint" },
      { key: "Resolution", value: "1080p" },
      { key: "FPS", value: "30 fps" },
    ],
  },
  {
    id: "desk",
    label: "Desk & digital",
    line: "Screen workflows, documents and speech from real desk work.",
    bullets: [
      { label: "What is recorded", value: "Screen, docs, and speech audio" },
      { label: "Typical rig", value: "Laptop + mic, optional webcam" },
      { label: "Output", value: "Video, PDF, WAV / transcripts" },
    ],
    sample: [
      { key: "Source", value: "Browser workflow" },
      { key: "Task", value: "Form fill" },
      { key: "Format", value: "MP4 + PDF" },
      { key: "Language", value: "Hindi" },
    ],
  },
];

function MediaFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative aspect-video overflow-hidden rounded-3xl border border-line bg-ink">
      {children}
    </div>
  );
}

function TabMedia({ id }: { id: CaptureTabId }) {
  if (id === "egocentric") {
    return (
      <MediaFrame>
        <LazyVideo
          src={mediaUrl("/media/data-collection-egocentric.mp4")}
          poster={mediaUrl("/media/data-collection-egocentric.jpg")}
          className="media-vivid h-full w-full object-cover"
        />
        <MediaAnnotations
          ratio={16 / 9}
          tag="Egocentric video · wood planing"
        />
      </MediaFrame>
    );
  }

  if (id === "exocentric") {
    return (
      <MediaFrame>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={mediaUrl("/media/data-collection-exocentric.jpg")}
          alt="Third-person view of a potter at a wheel in a courtyard"
          className="media-vivid h-full w-full object-cover"
          loading="lazy"
        />
        <MediaAnnotations ratio={16 / 9} tag="Exocentric video · pottery" />
      </MediaFrame>
    );
  }

  if (id === "physical") {
    return (
      <MediaFrame>
        <LazyVideo
          src={mediaUrl("/clips/06-soldering-pov-pose.mp4")}
          poster={mediaUrl("/clips/06-soldering-pov-pose.jpg")}
          className="media-vivid h-full w-full object-cover"
        />
        <MediaAnnotations
          ratio={16 / 9}
          tag="Hand-pose video · soldering"
        />
      </MediaFrame>
    );
  }

  return (
    <div className="aspect-video overflow-hidden rounded-3xl [&>*]:h-full">
      <DeskCapture scene="browser" />
    </div>
  );
}

export function CaptureTabs() {
  const baseId = useId();
  const [active, setActive] = useState<CaptureTabId>("egocentric");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeTab = TABS.find((t) => t.id === active) ?? TABS[0];
  const activeIndex = TABS.findIndex((t) => t.id === active);

  function select(id: CaptureTabId, focus = false) {
    setActive(id);
    if (focus) {
      const i = TABS.findIndex((t) => t.id === id);
      tabRefs.current[i]?.focus();
    }
  }

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft" && e.key !== "Home" && e.key !== "End") {
      return;
    }
    e.preventDefault();
    let next = activeIndex;
    if (e.key === "ArrowRight") next = (activeIndex + 1) % TABS.length;
    if (e.key === "ArrowLeft") next = (activeIndex - 1 + TABS.length) % TABS.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = TABS.length - 1;
    select(TABS[next].id, true);
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label="Capture methods"
        className="flex flex-wrap gap-2"
        onKeyDown={onKeyDown}
      >
        {TABS.map((tab, i) => {
          const selected = tab.id === active;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${tab.id}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => select(tab.id)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition motion-reduce:transition-none ${
                selected
                  ? "bg-ink text-paper"
                  : "border border-line bg-surface text-ink hover:bg-sand"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`${baseId}-panel`}
        aria-labelledby={`${baseId}-tab-${activeTab.id}`}
        className="mt-8 grid items-start gap-8 lg:grid-cols-2 lg:gap-12"
      >
        <div key={activeTab.id} className="capture-fade">
          <TabMedia id={activeTab.id} />
        </div>
        {/* All panels share one grid cell so the column keeps the tallest height and tabs never reflow. */}
        <div className="grid min-w-0">
          {TABS.map((tab) => {
            const on = tab.id === active;
            return (
              <div
                key={tab.id}
                aria-hidden={!on}
                className={`col-start-1 row-start-1 transition-opacity duration-200 motion-reduce:transition-none ${
                  on ? "opacity-100" : "pointer-events-none invisible opacity-0"
                }`}
              >
                <p className="text-base leading-relaxed text-ink sm:text-lg lg:truncate">{tab.line}</p>

                <dl className="mt-5 space-y-2.5">
                  {tab.bullets.map((b) => (
                    <div key={b.label} className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                      <dt className="shrink-0 text-xs font-semibold uppercase tracking-wide text-muted">
                        {b.label}
                      </dt>
                      <dd className="text-sm text-ink">{b.value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-5 rounded-2xl border border-line bg-paper/70 px-4 py-3">
                  <p className="font-mono text-[11px] uppercase tracking-widest text-muted">Sample record</p>
                  <dl className="mt-2.5 space-y-1.5">
                    {tab.sample.map((row) => (
                      <div key={row.key} className="flex items-baseline justify-between gap-4">
                        <dt className="font-mono text-[11px] text-muted">{row.key}</dt>
                        <dd className="text-right text-xs font-medium text-ink">{row.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
