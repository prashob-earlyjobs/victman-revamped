"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { MediaAnnotations } from "@/components/core/MediaAnnotations";
import { mediaUrl } from "@/lib/media";

const VIDEO_SRC = "/clips/08-forklift-pov-pose.mp4";
const VIDEO_POSTER = "/clips/08-forklift-pov-pose.jpg";

// TODO(victaman): confirm clip id, city and setting label before launch.
const CLIP_META = "clip_0412 · Bhiwandi · warehouse floor";

const STEPS = [
  { t: 0, label: "Grip wheel and lift lever" },
  { t: 2, label: "Raise forks" },
  { t: 5, label: "Steer toward rack" },
  { t: 8, label: "Drive down aisle" },
] as const;

function formatStepTime(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function activeStepIndex(time: number) {
  let active = 0;
  for (let i = 0; i < STEPS.length; i++) {
    if (time >= STEPS[i].t) active = i;
  }
  return active;
}

export function HeroCapture() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const footageRef = useRef<HTMLDivElement>(null);
  const userPausedRef = useRef(false);
  const inViewRef = useRef(false);
  const reduceMotionRef = useRef(false);
  const userStartedRef = useRef(false);

  const [playing, setPlaying] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

  const applyPlayback = useCallback(() => {
    const el = videoRef.current;
    if (!el) return;

    // Autoplay only when in view, not user-paused, and motion is allowed.
    // With prefers-reduced-motion, play only after an explicit Play press.
    const wantPlay =
      inViewRef.current &&
      !userPausedRef.current &&
      (!reduceMotionRef.current || userStartedRef.current);

    if (wantPlay) {
      void el.play().catch(() => {});
    } else {
      el.pause();
    }
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      const matches = mq.matches;
      reduceMotionRef.current = matches;
      if (matches) {
        userStartedRef.current = false;
        userPausedRef.current = true;
        videoRef.current?.pause();
        setPlaying(false);
      } else {
        userPausedRef.current = false;
        applyPlayback();
      }
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, [applyPlayback]);

  useEffect(() => {
    const root = footageRef.current;
    const el = videoRef.current;
    if (!root || !el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
        // Under reduced motion, leaving view clears the explicit start so we
        // never resume without another Play press.
        if (!entry.isIntersecting && reduceMotionRef.current) {
          userStartedRef.current = false;
        }
        applyPlayback();
      },
      { rootMargin: "10% 0px", threshold: 0.15 },
    );
    io.observe(root);
    return () => {
      io.disconnect();
      el.pause();
    };
  }, [applyPlayback]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onTime = () => setActiveStep(activeStepIndex(video.currentTime));

    video.addEventListener("play", onPlay);
    video.addEventListener("pause", onPause);
    video.addEventListener("timeupdate", onTime);
    return () => {
      video.removeEventListener("play", onPlay);
      video.removeEventListener("pause", onPause);
      video.removeEventListener("timeupdate", onTime);
    };
  }, []);

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;

    if (!el.paused) {
      userPausedRef.current = true;
      userStartedRef.current = false;
      el.pause();
      setPlaying(false);
      return;
    }

    userPausedRef.current = false;
    userStartedRef.current = true;
    void el.play().catch(() => {});
    setPlaying(true);
  };

  return (
    <div className="min-w-0">
      <div className="grid min-w-0 gap-4 lg:grid-cols-2 lg:items-stretch lg:gap-5">
        {/* Footage panel */}
        <div
          ref={footageRef}
          className="relative aspect-video min-w-0 overflow-hidden rounded-3xl bg-ink"
        >
          <video
            ref={videoRef}
            src={mediaUrl(VIDEO_SRC)}
            poster={mediaUrl(VIDEO_POSTER)}
            muted
            loop
            playsInline
            preload="metadata"
            className="media-vivid absolute inset-0 h-full w-full object-cover"
          />
          <div className="pointer-events-none absolute left-3 top-3 z-10 flex max-w-[calc(100%-1.5rem)] flex-wrap gap-2 sm:left-4 sm:top-4">
            <span className="rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-ink">
              <span className="text-accent">●</span> Footage
            </span>
            <span className="rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-ink">
              <span className="text-muted">○</span> Hand pose (estimated)
            </span>
          </div>
          <MediaAnnotations ratio={16 / 9} tag="Video · egocentric" />
        </div>

        {/* Labelled data panel */}
        <div className="relative flex min-h-0 min-w-0 flex-col overflow-hidden rounded-3xl border border-line bg-white">
          <div className="pointer-events-none absolute left-3 top-3 z-10 sm:left-4 sm:top-4">
            <span className="rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-ink shadow-sm ring-1 ring-line/60">
              <span className="text-accent">●</span> Labelled data
            </span>
          </div>

          <div className="flex min-h-0 flex-1 flex-col gap-4 px-4 pb-4 pt-12 sm:px-5 sm:pb-5 sm:pt-14">
            <p className="font-mono text-xs text-muted">{CLIP_META}</p>

            <ol className="space-y-1 lg:flex lg:flex-1 lg:flex-col lg:justify-around lg:space-y-0">
              {STEPS.map((step, i) => {
                const active = i === activeStep;
                return (
                  <li
                    key={step.label}
                    className={`flex items-baseline gap-3 rounded-lg px-2.5 py-2 text-sm lg:py-2.5 lg:text-base ${
                      active
                        ? "border-l-2 border-accent bg-accent-tint font-semibold text-ink"
                        : "border-l-2 border-transparent text-muted"
                    }`}
                  >
                    <span className="shrink-0 font-mono text-xs tabular-nums text-muted">
                      {formatStepTime(step.t)}
                    </span>
                    <span className="min-w-0 break-words">{step.label}</span>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>

      <div className="mt-4 flex min-w-0 items-start justify-between gap-3 sm:gap-4">
        <p className="min-w-0 flex-1 text-sm text-muted">
          The contributor&apos;s footage, with hand pose and task steps labelled frame by frame.
        </p>
        <button
          type="button"
          onClick={togglePlay}
          aria-pressed={playing}
          aria-label={playing ? "Pause video" : "Play video"}
          className="shrink-0 rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-semibold text-ink hover:bg-sand"
        >
          {playing ? "Pause" : "Play"}
        </button>
      </div>
    </div>
  );
}
