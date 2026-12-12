"use client";

import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { mediaUrl } from "@/lib/media";

type CheckpointId = "protocol" | "pilot" | "batch";

export type CheckpointLike = {
  id: CheckpointId;
  label?: string;
  body: string;
};

const CHECKPOINT_ORDER: readonly CheckpointId[] = ["protocol", "pilot", "batch"];

const TAB_TITLES: Record<CheckpointId, string> = {
  protocol: "Protocol",
  pilot: "Pilot",
  batch: "Batch",
};

function FolderIcon({ tone }: { tone: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`h-4 w-4 ${tone}`}
      aria-hidden="true"
    >
      <path d="M3.5 7.5a2 2 0 0 1 2-2h4l2 2h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2z" />
    </svg>
  );
}

function FileIcon({ tone }: { tone: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`h-4 w-4 ${tone}`}
      aria-hidden="true"
    >
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
    </svg>
  );
}

function ProtocolMock() {
  return (
    <div aria-hidden="true" className="rounded-3xl border border-line bg-surface p-4 sm:p-6">
      <div className="relative">
        <div className="absolute right-2 top-2 -rotate-12">
          <div className="rounded-lg border border-peach bg-peach px-3 py-2 font-mono text-[10px] font-semibold text-peach-ink shadow-sm">
            Signed off ✓
          </div>
        </div>

        <div className="rounded-2xl border border-line bg-paper/70 p-4 sm:p-6">
          <dl className="space-y-3">
            {[
              { k: "Task", v: "Assembly at workstation" },
              { k: "Setting", v: "Real workplace environment" },
              { k: "People", v: "On-site contributors" },
              { k: "Devices", v: "Head-mounted camera" },
              { k: "Format", v: "MP4 + JSON" },
            ].map((row) => (
              <div key={row.k} className="flex items-baseline justify-between gap-4">
                <dt className="text-xs font-semibold uppercase tracking-wide text-muted">{row.k}</dt>
                <dd className="font-mono text-xs font-medium text-ink">{row.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}

function PilotMock() {
  const thumbs = [
    { src: "/media/data-operations-pilot-1.mp4", poster: "/media/data-operations-pilot-1.jpg", chip: "Approved ✓", tone: "bg-mint text-mint-ink" },
    { src: "/media/data-operations-pilot-2.mp4", poster: "/media/data-operations-pilot-2.jpg", chip: "Approved ✓", tone: "bg-mint text-mint-ink" },
    { src: "/media/data-operations-pilot-3.mp4", poster: "/media/data-operations-pilot-3.jpg", chip: "Flagged", tone: "bg-peach text-peach-ink" },
    { src: "/media/data-operations-pilot-4.mp4", poster: "/media/data-operations-pilot-4.jpg", chip: "Approved ✓", tone: "bg-mint text-mint-ink" },
    { src: "/media/data-operations-pilot-5.mp4", poster: "/media/data-operations-pilot-5.jpg", chip: "Approved ✓", tone: "bg-mint text-mint-ink" },
    { src: "/media/data-operations-pilot-6.mp4", poster: "/media/data-operations-pilot-6.jpg", chip: "Flagged", tone: "bg-peach text-peach-ink" },
  ] as const;

  return (
    <div aria-hidden="true" className="rounded-3xl border border-line bg-surface p-4 sm:p-6">
      <div className="rounded-2xl border border-line bg-paper/70 p-3 sm:p-4">
        <div className="font-mono text-[11px] uppercase tracking-widest text-muted">Pilot review</div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {thumbs.map((t, i) => (
            <div key={`${t.chip}-${i}`} className="relative overflow-hidden rounded-xl bg-accent-tint">
              <video
                src={mediaUrl(t.src)}
                poster={mediaUrl(t.poster)}
                className="media-vivid aspect-video h-full w-full object-cover"
                autoPlay
                muted
                loop
                playsInline
                preload="none"
              />
              <span
                className={`absolute left-2 top-2 rounded-full px-2 py-0.5 text-[10px] font-semibold ${t.tone}`}
              >
                {t.chip}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function BatchMock() {
  const manifest = useMemo(
    () =>
      JSON.stringify(
        {
          clip_id: "clip_pilot_asset",
          task: "Assembly at workstation",
          device: "Head-mounted camera",
          consent: "Consent captured",
          qa_status: "Approved",
        },
        null,
        2,
      ),
    [],
  );

  return (
    <div aria-hidden="true" className="rounded-3xl border border-line bg-surface p-4 sm:p-6">
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-line bg-paper/70 p-4">
          <div className="font-mono text-[11px] uppercase tracking-widest text-muted">Batch folders</div>
          <ul className="mt-3 space-y-2">
            <li className="flex items-center gap-2 font-mono text-xs text-ink">
              <FolderIcon tone="text-sky-strong" />
              <span>clips/</span>
            </li>
            <li className="flex items-center gap-2 font-mono text-xs text-ink">
              <FileIcon tone="text-accent-deep" />
              <span>manifest.json</span>
            </li>
            <li className="flex items-center gap-2 font-mono text-xs text-ink">
              <FolderIcon tone="text-peach-strong" />
              <span>consent/</span>
            </li>
            <li className="flex items-center gap-2 font-mono text-xs text-ink">
              <FolderIcon tone="text-lilac-ink" />
              <span>qa/</span>
            </li>
          </ul>
        </div>

        <div className="rounded-2xl border border-line bg-paper/70 p-4">
          <div className="font-mono text-[11px] uppercase tracking-widest text-muted">Manifest snippet</div>
          <pre className="mt-3 overflow-auto rounded-xl bg-paper px-3 py-2 font-mono text-[11px] leading-relaxed text-ink">
            {manifest}
          </pre>
        </div>
      </div>
    </div>
  );
}

/**
 * CheckpointTabs
 * Decorative, code-built mock previews for Protocol / Pilot / Batch.
 *
 * Behaviour:
 * - 3 tabs: Protocol, Pilot, Batch. Default: Protocol.
 * - Auto-advance every 5s (Protocol → Pilot → Batch → Protocol) with a thin progress bar under the active tab filling over 5s.
 *   Any click, keypress or focus on the tabs stops auto-advance permanently.
 * - Pause while the section is off-screen (IntersectionObserver).
 * - prefers-reduced-motion: no auto-advance, no progress bar.
 * - role=tablist/tab/tabpanel, arrow keys move between tabs.
 */
export function CheckpointTabs({ checkpoints }: { checkpoints: readonly CheckpointLike[] }) {
  const baseId = useId();
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(activeIndex);
  const activeId = CHECKPOINT_ORDER[activeIndex] ?? "protocol";

  const captionById = useMemo(() => {
    const map = new Map<CheckpointId, string>();
    for (const c of checkpoints) map.set(c.id, c.body);
    return map;
  }, [checkpoints]);

  const [reducedMotion, setReducedMotion] = useState(false);
  const [motionResolved, setMotionResolved] = useState(false);
  const [userStoppedAuto, setUserStoppedAuto] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [progress, setProgress] = useState(0); // 0..1

  const totalMs = 5000;
  const deadlineRef = useRef<number | null>(null);
  const remainingMsRef = useRef<number>(totalMs);
  const rafRef = useRef<number | null>(null);
  const lastProgressUpdateRef = useRef<number>(0);

  const autoEnabled = motionResolved && !reducedMotion && !userStoppedAuto;

  function stopAutoPermanently(resetProgress: boolean) {
    setUserStoppedAuto(true);
    deadlineRef.current = null;
    remainingMsRef.current = totalMs;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
    if (resetProgress) setProgress(0);
  }

  function goToIndex(index: number, focus = true) {
    setActiveIndex(index);
    activeIndexRef.current = index;
    remainingMsRef.current = totalMs;
    deadlineRef.current = null;
    setProgress(0);
    if (focus) tabRefs.current[index]?.focus();
  }

  function onKeyDownTablist(e: KeyboardEvent<HTMLDivElement>) {
    // Any key interaction on the tab controls disables auto-advance permanently.
    stopAutoPermanently(true);

    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)) return;
    e.preventDefault();

    let next = activeIndex;
    if (e.key === "ArrowRight") next = (activeIndex + 1) % CHECKPOINT_ORDER.length;
    if (e.key === "ArrowLeft") next = (activeIndex - 1 + CHECKPOINT_ORDER.length) % CHECKPOINT_ORDER.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = CHECKPOINT_ORDER.length - 1;
    if (next !== activeIndex) goToIndex(next, true);
  }

  // Setup prefers-reduced-motion.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    setMotionResolved(true);
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Pause/resume based on viewport visibility.
  useEffect(() => {
    if (!sectionRef.current) return;
    const el = sectionRef.current;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        const visible = Boolean(entry?.isIntersecting);
        setIsVisible(visible);
      },
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Drive auto-advance + progress bar.
  useEffect(() => {
    if (!autoEnabled) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
      deadlineRef.current = null;
      return;
    }

    if (!isVisible) {
      // Freeze remaining time when leaving the viewport.
      if (deadlineRef.current != null) {
        remainingMsRef.current = Math.max(0, deadlineRef.current - performance.now());
      }
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
      deadlineRef.current = null;
      return;
    }

    // Start or resume the cycle.
    if (deadlineRef.current == null) {
      deadlineRef.current = performance.now() + remainingMsRef.current;
      remainingMsRef.current = Math.max(0, remainingMsRef.current);
    }

    const tick = () => {
      const now = performance.now();
      const deadline = deadlineRef.current;
      if (deadline == null) return;

      const msLeft = Math.max(0, deadline - now);
      const elapsed = totalMs - msLeft;
      const nextProgress = elapsed / totalMs;

      if (now - lastProgressUpdateRef.current > 50 || nextProgress >= 1) {
        lastProgressUpdateRef.current = now;
        setProgress(Math.min(1, Math.max(0, nextProgress)));
      }

      if (msLeft <= 0) {
        const nextIndex = (activeIndexRef.current + 1) % CHECKPOINT_ORDER.length;
        activeIndexRef.current = nextIndex;
        setActiveIndex(nextIndex);
        remainingMsRef.current = totalMs;
        deadlineRef.current = performance.now() + remainingMsRef.current;
        setProgress(0);
        // Continue with the next cycle immediately.
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    };
  }, [autoEnabled, isVisible]);

  // Keep the ref synced for the timer loop.
  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  const showProgressBar = motionResolved && !reducedMotion;

  return (
    <div ref={sectionRef} className="mt-10 grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-12">
      <div>
        <div className="sr-only">{TAB_TITLES[activeId]} deliverables</div>
        {activeId === "protocol" ? (
          <div
            role="tabpanel"
            id={`${baseId}-panel`}
            aria-labelledby={`${baseId}-tab-protocol`}
          >
            <ProtocolMock />
          </div>
        ) : null}
        {activeId === "pilot" ? (
          <div
            role="tabpanel"
            id={`${baseId}-panel`}
            aria-labelledby={`${baseId}-tab-pilot`}
          >
            <PilotMock />
          </div>
        ) : null}
        {activeId === "batch" ? (
          <div
            role="tabpanel"
            id={`${baseId}-panel`}
            aria-labelledby={`${baseId}-tab-batch`}
          >
            <BatchMock />
          </div>
        ) : null}
      </div>

      <div>
        <div
          role="tablist"
          aria-label="Checkpoint deliverables"
          className="grid grid-cols-3 gap-2"
          onKeyDown={onKeyDownTablist}
          onFocusCapture={() => {
            if (!autoEnabled) return;
            stopAutoPermanently(false);
          }}
        >
          {CHECKPOINT_ORDER.map((id, i) => {
            const selected = i === activeIndex;
            return (
              <button
                key={id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`${baseId}-tab-${id}`}
                aria-selected={selected}
                aria-controls={`${baseId}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => {
                  if (autoEnabled) stopAutoPermanently(true);
                  if (!selected) goToIndex(i, false);
                }}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition motion-reduce:transition-none ${
                  selected
                    ? "bg-ink text-paper"
                    : "border border-line bg-surface text-ink hover:bg-sand"
                }`}
              >
                {TAB_TITLES[id]}
              </button>
            );
          })}
        </div>

        {showProgressBar ? (
          <div className="mt-2 grid grid-cols-3 gap-2">
            {CHECKPOINT_ORDER.map((_id, i) => (
              <div key={i} className="relative h-[2px] rounded-full bg-line">
                {i === activeIndex ? (
                  <div
                    className="absolute inset-y-0 left-0 rounded-full bg-peach-strong"
                    style={{ width: `${progress * 100}%` }}
                  />
                ) : null}
              </div>
            ))}
          </div>
        ) : null}

        <p className="mt-5 text-sm leading-relaxed text-ink/80">
          {captionById.get(activeId) ?? ""}
        </p>
      </div>
    </div>
  );
}

