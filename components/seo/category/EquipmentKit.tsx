type IconKind = "camera" | "mount" | "tripod" | "mic" | "device" | "drone" | "sensor";

function iconKind(text: string): IconKind {
  const t = text.toLowerCase();
  if (/camera|head-mounted|glasses/.test(t)) return "camera";
  if (/chest|mount|harness|strap/.test(t)) return "mount";
  if (/tripod|fixed/.test(t)) return "tripod";
  if (/mic|audio|recorder/.test(t)) return "mic";
  if (/phone|tablet|screen|laptop/.test(t)) return "device";
  if (/drone/.test(t)) return "drone";
  if (/log|sensor|imu|glove|force/.test(t)) return "sensor";
  return "camera";
}

const paths: Record<IconKind, string> = {
  camera: "M3 8.5A1.5 1.5 0 0 1 4.5 7h2l1.2-1.8A1 1 0 0 1 8.5 5h7a1 1 0 0 1 .8.4L17.5 7h2A1.5 1.5 0 0 1 21 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5zM12 16a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z",
  mount: "M12 3v6M8 5h8M7 9h10l1 3H6zM9 12v6a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-6M10 21h4",
  tripod: "M12 3v10M8 7h8M12 13 6 21M12 13l6 8M10 21h4",
  mic: "M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM7 11a5 5 0 0 0 10 0M12 16v5M9 21h6",
  device: "M7 3h10a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm5 16h.01",
  drone: "M12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM5 7l3 3M19 7l-3 3M5 17l3-3M19 17l-3-3M4 5h4v4H4zM16 5h4v4h-4zM4 15h4v4H4zM16 15h4v4h-4z",
  sensor: "M3 12h4l2-6 4 12 2-6h6",
};

function KitIcon({ text }: { text: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={24}
      height={24}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[iconKind(text)]} />
    </svg>
  );
}

function capitalise(s: string) {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}

const gridByCount: Record<number, string> = {
  1: "grid-cols-1 max-w-md",
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
};

export function EquipmentKit({ items }: { items: string[] }) {
  const count = Math.min(Math.max(items.length, 1), 4);
  const grid = gridByCount[count] ?? gridByCount[4];

  return (
    <ul className={`grid gap-4 ${grid}`}>
      {items.map((item, i) => (
        <li
          key={item}
          className="flex h-full flex-col rounded-3xl bg-surface p-5 ring-1 ring-line"
        >
          <div className="flex items-start justify-between gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-lilac text-lilac-ink">
              <KitIcon text={item} />
            </span>
          </div>
          <h3 className="mt-4 font-display text-lg font-bold text-ink">
            {capitalise(item)}
          </h3>
        </li>
      ))}
    </ul>
  );
}
