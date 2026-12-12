"use client";

import { mediaUrl } from "@/lib/media";
import { placeholderSrc } from "@/lib/placeholder";
import {
  useEffect,
  useId,
  useRef,
  useState,
  type RefObject,
} from "react";
import styles from "./ClusterOrbit.module.css";

export type ClusterOrbitSolution = {
  slug: string;
  name: string;
  problem: string;
};

export type ClusterOrbitCluster = {
  id: string;
  label: string;
  count: number;
  solutions: ClusterOrbitSolution[];
  /** Tile image; falls back to a placeholder. */
  image?: string;
};

function capitalise(s: string) {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}

function ClusterPanel({
  cluster,
  panelId,
  onClose,
  closeRef,
}: {
  cluster: ClusterOrbitCluster;
  panelId: string;
  onClose: () => void;
  closeRef: RefObject<HTMLButtonElement | null>;
}) {
  const shown = cluster.solutions.slice(0, 4);

  return (
    <div
      id={panelId}
      className={styles.panel}
      role="dialog"
      aria-modal="false"
      aria-labelledby={`${panelId}-title`}
    >
      <div className={styles.panelHead}>
        <div>
          <h3 id={`${panelId}-title`} className={styles.panelTitle}>
            {cluster.label}
          </h3>
          <p className={styles.panelMeta}>
            <span className="tabular-nums">{cluster.count}</span>{" "}
            {cluster.count === 1 ? "solution" : "solutions"}
          </p>
        </div>
        <button
          ref={closeRef}
          type="button"
          className={styles.close}
          aria-label="Close cluster details"
          onClick={onClose}
        >
          ×
        </button>
      </div>
      <ul className={styles.list}>
        {shown.map((s) => (
          <li key={s.slug}>
            <span className={styles.listItemName}>{s.name}</span>
            <span className={styles.listItemProblem}>
              {capitalise(s.problem)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ClusterTile({
  cluster,
  active,
  panelId,
  className,
  onOpen,
  onHoverChange,
}: {
  cluster: ClusterOrbitCluster;
  active: boolean;
  panelId: string;
  className?: string;
  onOpen: (el: HTMLButtonElement) => void;
  onHoverChange: (hovering: boolean) => void;
}) {
  return (
    <button
      type="button"
      className={`${styles.tile} ${active ? styles.tileActive : ""} ${className ?? ""}`}
      aria-label={`${cluster.label}, ${cluster.count} ${cluster.count === 1 ? "solution" : "solutions"}`}
      aria-expanded={active}
      aria-controls={active ? panelId : undefined}
      onClick={(e) => onOpen(e.currentTarget)}
      onMouseEnter={() => onHoverChange(true)}
      onMouseLeave={() => onHoverChange(false)}
      onFocus={() => onHoverChange(true)}
      onBlur={(e) => {
        if (!e.currentTarget.parentElement?.contains(e.relatedTarget as Node)) {
          onHoverChange(false);
        }
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={mediaUrl(cluster.image ?? placeholderSrc(400, 400))}
        alt=""
        className={`${styles.tileImg} media-vivid`}
        loading="lazy"
      />
      <span className={styles.tileCaption} aria-hidden>
        {cluster.label}
      </span>
    </button>
  );
}

export function ClusterOrbit({
  clusters,
  headline = "Find your solution",
}: {
  clusters: ClusterOrbitCluster[];
  headline?: string;
}) {
  const reactId = useId();
  const panelId = `${reactId}-panel`;
  const [activeId, setActiveId] = useState<string | null>(null);
  const [hovering, setHovering] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastTileRef = useRef<HTMLButtonElement | null>(null);

  const active = clusters.find((c) => c.id === activeId) ?? null;
  const paused = hovering || activeId !== null;

  useEffect(() => {
    if (!activeId) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveId(null);
        lastTileRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => window.removeEventListener("keydown", onKey);
  }, [activeId]);

  function openCluster(id: string, el: HTMLButtonElement) {
    lastTileRef.current = el;
    setActiveId((prev) => (prev === id ? null : id));
  }

  function closePanel() {
    setActiveId(null);
    lastTileRef.current?.focus();
  }

  return (
    <div className={styles.root}>
      <h2 className={styles.headline}>{headline}</h2>

      <div className={styles.shell}>
        <div className={styles.desktop}>
          <div className={styles.stage}>
            <div className={styles.ring} aria-hidden />
            <div
              className={`${styles.spinner} ${paused ? styles.spinnerPaused : ""}`}
            >
              {clusters.map((cluster, i) => {
                const angle = `${(360 / Math.max(clusters.length, 1)) * i}deg`;
                return (
                  <div
                    key={cluster.id}
                    className={styles.slot}
                    style={{ ["--angle" as string]: angle }}
                  >
                    <div className={styles.tileSpin}>
                      <ClusterTile
                        cluster={cluster}
                        active={activeId === cluster.id}
                        panelId={panelId}
                        onOpen={(el) => openCluster(cluster.id, el)}
                        onHoverChange={setHovering}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className={styles.mobile}>
          <div className={styles.grid} role="list">
            {clusters.map((cluster) => (
              <div key={cluster.id} role="listitem">
                <ClusterTile
                  cluster={cluster}
                  active={activeId === cluster.id}
                  panelId={panelId}
                  className={styles.gridTile}
                  onOpen={(el) => openCluster(cluster.id, el)}
                  onHoverChange={setHovering}
                />
              </div>
            ))}
          </div>
        </div>

        {active ? (
          <div className={styles.panelSlot}>
            <ClusterPanel
              cluster={active}
              panelId={panelId}
              onClose={closePanel}
              closeRef={closeRef}
            />
          </div>
        ) : null}
      </div>
    </div>
  );
}
