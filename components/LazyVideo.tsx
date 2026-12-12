"use client";

import { useEffect, useRef, useState } from "react";
import { mediaUrl } from "@/lib/media";

// Plays muted only while the tile is in view; never autoplays with sound.
// Honours prefers-reduced-motion by freezing on the poster / first frame.
// Pass eager for above-the-fold hero media (always playing, no IntersectionObserver).
export function LazyVideo({
  src,
  poster,
  className,
  eager = false,
}: {
  src: string;
  poster?: string;
  className?: string;
  eager?: boolean;
}) {
  const resolvedSrc = mediaUrl(src);
  const resolvedPoster = poster ? mediaUrl(poster) : undefined;
  const ref = useRef<HTMLVideoElement>(null);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduceMotion) return;

    if (eager) {
      void el.play().catch(() => {});

      const onVisibility = () => {
        if (document.visibilityState === "visible") {
          void el.play().catch(() => {});
        }
      };
      const onPause = () => {
        if (!document.hidden) {
          void el.play().catch(() => {});
        }
      };

      document.addEventListener("visibilitychange", onVisibility);
      el.addEventListener("pause", onPause);
      return () => {
        document.removeEventListener("visibilitychange", onVisibility);
        el.removeEventListener("pause", onPause);
      };
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.muted = true;
          void el.play().catch(() => {});
        } else {
          el.pause();
        }
      },
      { rootMargin: "10% 0px", threshold: 0.15 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      el.pause();
    };
  }, [reduceMotion, eager]);

  if (reduceMotion && resolvedPoster) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={resolvedPoster} alt="" className={className} />;
  }

  if (eager) {
    return (
      <video
        ref={ref}
        src={resolvedSrc}
        poster={resolvedPoster}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className={className}
      />
    );
  }

  return (
    <video
      ref={ref}
      src={resolvedSrc}
      poster={resolvedPoster}
      muted
      loop
      playsInline
      preload="none"
      className={className}
    />
  );
}
