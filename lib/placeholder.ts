// Soft placeholder for media that has no unique asset yet: a light warm tint with a
// small camera or film icon, as an inline SVG data URI (no network request).
// Swap the src for a real file once one exists (each asset may be used only once on the site).
export function placeholderSrc(w: number, h: number, kind: "img" | "video" = "img"): string {
  const s = Math.round(Math.min(w, h) * 0.09);
  const x = (w - s) / 2;
  const y = (h - s) / 2;
  const icon =
    kind === "video"
      ? // play triangle in a rounded frame
        `<rect x="1.5" y="3" width="21" height="18" rx="3"/><path d="M10 8.5v7l6-3.5z" fill="#c9a98a" stroke="none"/>`
      : // camera
        `<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>`;
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">` +
    `<rect width="100%" height="100%" fill="#f6eee3"/>` +
    `<svg x="${x}" y="${y}" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="#c9a98a" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${icon}</svg>` +
    `</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
