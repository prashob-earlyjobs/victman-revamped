"use client";

import { useRef, useState, type KeyboardEvent } from "react";

export type MockupNote = {
  line: number;
  title: string;
  body: string;
};

export function AnnotatedMockup({
  lines,
  notes,
}: {
  lines: string[];
  notes: MockupNote[];
}) {
  const noteRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [active, setActive] = useState(0);

  const activeNote = notes[active];
  const highlightedLine = activeNote?.line;

  function onNoteKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") next = (index + 1) % notes.length;
    if (e.key === "ArrowUp" || e.key === "ArrowLeft")
      next = (index - 1 + notes.length) % notes.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = notes.length - 1;
    if (next === index) return;
    e.preventDefault();
    setActive(next);
    noteRefs.current[next]?.focus();
  }

  function lineNoteIndex(lineNumber: number) {
    return notes.findIndex((n) => n.line === lineNumber);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-10">
      <div
        className="overflow-hidden rounded-2xl border border-line bg-ink text-paper"
        role="region"
        aria-label="Annotated mockup"
      >
        <pre className="overflow-x-auto p-4 font-mono text-xs leading-6 sm:p-5 sm:text-sm">
          <code>
            {lines.map((line, i) => {
              const lineNumber = i + 1;
              const noteIndex = lineNoteIndex(lineNumber);
              const isHighlight = highlightedLine === lineNumber;
              const hasNote = noteIndex >= 0;

              return (
                <span
                  key={lineNumber}
                  className={`flex gap-3 rounded px-1 ${
                    isHighlight ? "bg-accent/20" : ""
                  }`}
                  onMouseEnter={hasNote ? () => setActive(noteIndex) : undefined}
                  onFocus={hasNote ? () => setActive(noteIndex) : undefined}
                  tabIndex={hasNote ? 0 : undefined}
                  role={hasNote ? "button" : undefined}
                  aria-pressed={hasNote ? noteIndex === active : undefined}
                  onKeyDown={
                    hasNote
                      ? (e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setActive(noteIndex);
                          }
                        }
                      : undefined
                  }
                  onClick={hasNote ? () => setActive(noteIndex) : undefined}
                >
                  <span
                    className="w-6 shrink-0 select-none text-right text-paper/40"
                    aria-hidden="true"
                  >
                    {lineNumber}
                  </span>
                  <span className="min-w-0 flex-1 whitespace-pre-wrap break-all text-paper/90">
                    {line || " "}
                  </span>
                </span>
              );
            })}
          </code>
        </pre>
      </div>

      <ol className="space-y-3">
        {notes.map((note, index) => {
          const pressed = index === active;
          return (
            <li key={`${note.line}-${note.title}`}>
              <button
                type="button"
                ref={(el) => {
                  noteRefs.current[index] = el;
                }}
                aria-pressed={pressed}
                onClick={() => setActive(index)}
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                onKeyDown={(e) => onNoteKeyDown(e, index)}
                className={`w-full rounded-2xl border px-4 py-3 text-left outline-none transition-colors focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-paper ${
                  pressed
                    ? "border-accent bg-accent-tint"
                    : "border-line bg-surface hover:border-accent/40"
                }`}
              >
                <span className="flex items-baseline gap-2">
                  <span className="font-mono text-xs font-semibold text-accent-deep">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm font-semibold text-ink">{note.title}</span>
                  <span className="ml-auto font-mono text-[10px] uppercase tracking-wide text-muted">
                    L{note.line}
                  </span>
                </span>
                <span className="mt-1.5 block text-sm leading-relaxed text-muted">
                  {note.body}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
