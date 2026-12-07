"use client";

import { useEffect, useState } from "react";

export type DeskScene = "invoice" | "ticket" | "ocr" | "browser";

type SceneConfig = {
  title: string;
  events: readonly string[];
  stepCount: number;
};

const scenes: Record<DeskScene, SceneConfig> = {
  invoice: {
    title: "ledger.xlsx — Sheet1",
    events: [
      "click  field: invoice_no",
      "type   'INV-2041'",
      "scroll  +240px",
      "key    Tab",
    ],
    stepCount: 4,
  },
  ticket: {
    title: "helpdesk — queue",
    events: [
      "click  row: ticket_3",
      "select priority: high",
      "click  assign",
      "key    Enter",
    ],
    stepCount: 4,
  },
  ocr: {
    title: "scan_0142.pdf",
    events: [
      "draw   bbox: date",
      "label  field: total",
      "zoom   +25%",
      "key    N",
    ],
    stepCount: 4,
  },
  browser: {
    title: "browser — form",
    events: [
      "nav    /checkout",
      "click  input: pincode",
      "type   '560034'",
      "click  Continue",
    ],
    stepCount: 4,
  },
};

const invoiceFields = [
  { id: "invoice_no", label: "Invoice no", value: "INV-2041", top: 28, left: 18 },
  { id: "vendor", label: "Vendor", value: "Vendor 014", top: 28, left: 58 },
  { id: "amount", label: "Amount", value: "4,820.00", top: 58, left: 18 },
  { id: "notes", label: "Notes", value: "Shelf restock", top: 58, left: 58 },
] as const;

const tickets = [
  { id: "ticket_1", subject: "Shelf restock delay", priority: "low", status: "open" },
  { id: "ticket_2", subject: "Invoice mismatch", priority: "med", status: "open" },
  { id: "ticket_3", subject: "Pickup window change", priority: "high", status: "open" },
  { id: "ticket_4", subject: "Label reprint", priority: "low", status: "queued" },
] as const;

const ocrBoxes = [
  { id: "date", label: "date", top: 18, left: 12, width: 28, height: 10 },
  { id: "vendor", label: "vendor", top: 34, left: 12, width: 42, height: 10 },
  { id: "total", label: "total", top: 58, left: 52, width: 32, height: 12 },
  { id: "items", label: "items", top: 72, left: 12, width: 56, height: 14 },
] as const;

const browserFields = [
  { id: "name", label: "Full name", value: "A. Sharma", top: 22, left: 10 },
  { id: "pincode", label: "Pincode", value: "560034", top: 48, left: 10 },
  { id: "phone", label: "Phone", value: "98XXX 0142", top: 48, left: 52 },
  { id: "continue", label: "Continue", value: "", top: 78, left: 10 },
] as const;

function InvoiceScene({ step, reduceMotion }: { step: number; reduceMotion: boolean }) {
  const cursor = invoiceFields[step];
  return (
    <>
      <div className="mb-3 grid grid-cols-4 gap-px overflow-hidden rounded-lg border border-line bg-line text-[10px] font-mono">
        {["A", "B", "C", "D"].map((col) => (
          <div key={col} className="bg-sand px-2 py-1 text-center text-muted">
            {col}
          </div>
        ))}
      </div>
      <div className="relative h-[calc(100%-2rem)]">
        {invoiceFields.map((f) => (
          <div
            key={f.id}
            className={`absolute w-[38%] rounded-lg border px-2.5 py-2 transition-colors ${
              f.id === cursor.id ? "border-accent bg-accent-tint" : "border-line bg-surface"
            }`}
            style={{ top: `${f.top}%`, left: `${f.left}%` }}
          >
            <p className="text-[10px] uppercase tracking-wide text-muted">{f.label}</p>
            <p className="mt-0.5 text-xs font-medium text-ink">{f.value}</p>
          </div>
        ))}
        {!reduceMotion ? (
          <span
            className="pointer-events-none absolute z-10 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-ink bg-accent shadow transition-all duration-500 ease-out motion-reduce:transition-none"
            style={{
              top: `calc(${cursor.top}% + 1.6rem)`,
              left: `calc(${cursor.left}% + 18%)`,
            }}
          />
        ) : null}
      </div>
    </>
  );
}

function TicketScene({ step, reduceMotion }: { step: number; reduceMotion: boolean }) {
  // Always highlight ticket_3; later steps set priority / assign.
  const activeIdx = 2;
  const showPriority = step >= 1;
  const showAssign = step >= 2;

  return (
    <div className="relative flex h-full flex-col gap-1.5">
      <div className="mb-1 grid grid-cols-[1fr_auto_auto] gap-2 px-1 font-mono text-[9px] uppercase tracking-wide text-muted">
        <span>Subject</span>
        <span>Pri</span>
        <span>Status</span>
      </div>
      {tickets.map((t, i) => {
        const selected = i === activeIdx;
        const priority = selected && showPriority ? "high" : t.priority;
        return (
          <div
            key={t.id}
            className={`relative grid grid-cols-[1fr_auto_auto] items-center gap-2 rounded-lg border px-2.5 py-2 transition-colors ${
              selected ? "border-accent bg-accent-tint" : "border-line bg-surface"
            }`}
          >
            <p className="truncate text-xs font-medium text-ink">{t.subject}</p>
            <span
              className={`rounded-full px-1.5 py-0.5 font-mono text-[9px] uppercase ${
                priority === "high"
                  ? "bg-peach text-peach-ink"
                  : priority === "med"
                    ? "bg-butter text-butter-ink"
                    : "bg-sand text-muted"
              }`}
            >
              {priority}
            </span>
            <span className="font-mono text-[9px] text-muted">{t.status}</span>
          </div>
        );
      })}
      {showAssign ? (
        <div className="mt-auto flex justify-end pt-1">
          <span
            className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
              step >= 2 ? "border-accent bg-accent text-ink" : "border-line bg-surface text-muted"
            }`}
          >
            Assign
          </span>
        </div>
      ) : null}
      {!reduceMotion ? (
        <span
          className="pointer-events-none absolute z-10 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-ink bg-accent shadow transition-all duration-500 ease-out motion-reduce:transition-none"
          style={{
            top: step < 2 ? `${18 + activeIdx * 18}%` : "88%",
            left: step === 1 ? "72%" : step >= 2 ? "88%" : "40%",
          }}
        />
      ) : null}
    </div>
  );
}

function OcrScene({ step, reduceMotion }: { step: number; reduceMotion: boolean }) {
  const visibleCount = Math.min(step + 1, ocrBoxes.length);
  const cursor = ocrBoxes[Math.min(step, ocrBoxes.length - 1)];
  const zoomed = step >= 2;

  return (
    <div
      className={`relative h-full overflow-hidden rounded-lg border border-line bg-surface transition-transform duration-500 ${
        zoomed ? "origin-top-left scale-110" : ""
      }`}
    >
      {/* Grey text bars standing in for a scanned page */}
      <div className="absolute inset-3 space-y-2.5" aria-hidden="true">
        <div className="h-2 w-1/3 rounded-sm bg-line" />
        <div className="h-1.5 w-2/3 rounded-sm bg-line/80" />
        <div className="h-1.5 w-1/2 rounded-sm bg-line/70" />
        <div className="mt-4 h-1.5 w-4/5 rounded-sm bg-line/80" />
        <div className="h-1.5 w-3/5 rounded-sm bg-line/70" />
        <div className="h-1.5 w-2/3 rounded-sm bg-line/60" />
        <div className="mt-6 h-1.5 w-1/4 rounded-sm bg-line/80" />
        <div className="h-2 w-1/3 rounded-sm bg-line" />
        <div className="mt-4 space-y-1.5">
          <div className="h-1.5 w-full rounded-sm bg-line/70" />
          <div className="h-1.5 w-11/12 rounded-sm bg-line/60" />
          <div className="h-1.5 w-4/5 rounded-sm bg-line/50" />
        </div>
      </div>
      {ocrBoxes.slice(0, visibleCount).map((box) => (
        <div
          key={box.id}
          className="absolute rounded border-2 border-accent bg-accent/10"
          style={{
            top: `${box.top}%`,
            left: `${box.left}%`,
            width: `${box.width}%`,
            height: `${box.height}%`,
          }}
        >
          <span className="absolute -top-4 left-0 whitespace-nowrap rounded-full bg-accent px-1.5 py-0.5 font-mono text-[9px] font-semibold leading-none text-ink">
            {box.label}
          </span>
        </div>
      ))}
      {!reduceMotion ? (
        <span
          className="pointer-events-none absolute z-10 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-ink bg-accent shadow transition-all duration-500 ease-out motion-reduce:transition-none"
          style={{
            top: `calc(${cursor.top}% + ${cursor.height / 2}%)`,
            left: `calc(${cursor.left}% + ${cursor.width / 2}%)`,
          }}
        />
      ) : null}
    </div>
  );
}

function BrowserScene({ step, reduceMotion }: { step: number; reduceMotion: boolean }) {
  const activeId =
    step === 0 ? "name" : step === 1 || step === 2 ? "pincode" : "continue";
  const typed = step >= 2;
  const cursor = browserFields.find((f) => f.id === activeId) ?? browserFields[0];

  return (
    <div className="relative flex h-full flex-col">
      <div className="mb-3 flex items-center gap-2 rounded-lg border border-line bg-sand px-2.5 py-1.5">
        <span className="font-mono text-[9px] text-muted">https://</span>
        <span className="truncate font-mono text-[10px] text-ink">
          local /checkout
        </span>
      </div>
      <div className="relative flex-1">
        {browserFields.map((f) => {
          if (f.id === "continue") {
            return (
              <button
                key={f.id}
                type="button"
                tabIndex={-1}
                className={`absolute rounded-lg border px-4 py-2 text-xs font-semibold transition-colors ${
                  activeId === "continue"
                    ? "border-accent bg-accent text-ink"
                    : "border-line bg-surface text-muted"
                }`}
                style={{ top: `${f.top}%`, left: `${f.left}%` }}
              >
                Continue
              </button>
            );
          }
          const value =
            f.id === "pincode" ? (typed ? "560034" : step >= 1 ? "|" : "") : f.value;
          return (
            <div
              key={f.id}
              className={`absolute w-[40%] rounded-lg border px-2.5 py-2 transition-colors ${
                f.id === activeId ? "border-accent bg-accent-tint" : "border-line bg-surface"
              }`}
              style={{ top: `${f.top}%`, left: `${f.left}%` }}
            >
              <p className="text-[10px] uppercase tracking-wide text-muted">{f.label}</p>
              <p className="mt-0.5 min-h-[1rem] text-xs font-medium text-ink">{value}</p>
            </div>
          );
        })}
        {!reduceMotion ? (
          <span
            className="pointer-events-none absolute z-10 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-ink bg-accent shadow transition-all duration-500 ease-out motion-reduce:transition-none"
            style={{
              top: `calc(${cursor.top}% + 1.6rem)`,
              left:
                cursor.id === "continue"
                  ? `calc(${cursor.left}% + 3rem)`
                  : `calc(${cursor.left}% + 18%)`,
            }}
          />
        ) : null}
      </div>
    </div>
  );
}

export function DeskCapture({ scene = "invoice" }: { scene?: DeskScene } = {}) {
  const config = scenes[scene];
  const [step, setStep] = useState(0);
  const [log, setLog] = useState<string[]>([config.events[0]]);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mq.matches);
    const onChange = () => setReduceMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Reset when scene changes
  useEffect(() => {
    setStep(0);
    setLog([config.events[0]]);
  }, [scene, config.events]);

  useEffect(() => {
    if (reduceMotion) return;
    const id = window.setInterval(() => {
      setStep((s) => (s + 1) % config.stepCount);
    }, 1600);
    return () => window.clearInterval(id);
  }, [reduceMotion, config.stepCount]);

  useEffect(() => {
    const line = config.events[step];
    setLog((prev) => {
      if (prev.length === 1 && prev[0] === line) return prev;
      return [...prev, line].slice(-5);
    });
  }, [step, config.events]);

  return (
    <div className="grid gap-4 sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]" aria-hidden="true">
      <div className="rounded-3xl border border-line bg-surface p-3 shadow-sm">
        <div className="mb-2 flex items-center justify-between gap-3 px-1">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] text-muted">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500" />
            </span>
            REC
          </span>
          <span className="font-mono text-[11px] text-muted">screen 1920×1080 · 30 fps</span>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-paper">
          <div className="absolute inset-x-0 top-0 flex h-8 items-center gap-1.5 border-b border-line bg-sand px-3">
            <span className="h-2 w-2 rounded-full bg-line" />
            <span className="h-2 w-2 rounded-full bg-line" />
            <span className="h-2 w-2 rounded-full bg-line" />
            <span className="ml-2 truncate font-mono text-[10px] text-muted">{config.title}</span>
          </div>

          <div className="absolute inset-x-0 bottom-0 top-8 p-4">
            {scene === "invoice" ? (
              <InvoiceScene step={step} reduceMotion={reduceMotion} />
            ) : scene === "ticket" ? (
              <TicketScene step={step} reduceMotion={reduceMotion} />
            ) : scene === "ocr" ? (
              <OcrScene step={step} reduceMotion={reduceMotion} />
            ) : (
              <BrowserScene step={step} reduceMotion={reduceMotion} />
            )}
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-line bg-ink p-4 text-paper">
        <p className="font-mono text-[10px] uppercase tracking-widest text-paper/50">event log</p>
        <ul className="mt-3 space-y-1.5 font-mono text-xs leading-relaxed text-paper/80">
          {log.map((line, i) => (
            <li key={`${line}-${i}`} className="truncate">
              <span className="text-paper/40">{String(i + 1).padStart(2, "0")}</span> {line}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
