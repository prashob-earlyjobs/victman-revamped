import fs from "node:fs";
import path from "node:path";

const pub = path.join(process.cwd(), "public");

// Logo: drop the official file at public/brand/logo.png (or .svg) and it is used everywhere.
export function logoSrc(): string | null {
  for (const f of ["brand/logo.svg", "brand/logo.png"]) {
    if (fs.existsSync(path.join(pub, f))) return `/${f}`;
  }
  return null;
}

// Hero mosaic: every image in public/hero/ is used, in filename order.
export function heroImages(): string[] {
  const dir = path.join(pub, "hero");
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => /\.(jpe?g|png|webp|avif)$/i.test(f))
    .sort()
    .map((f) => `/hero/${f}`);
}

// Hero mosaic clips: mp4/webm in public/clips/, with matching .jpg poster when present.
export type HeroClip = { src: string; poster: string | null };

export function heroClips(): HeroClip[] {
  const dir = path.join(pub, "clips");
  if (!fs.existsSync(dir)) return [];
  const files = fs.readdirSync(dir);
  const videos = files.filter((f) => /\.(mp4|webm)$/i.test(f)).sort();
  // One entry per stem; prefer .mp4 when both formats exist.
  const byStem = new Map<string, string>();
  for (const f of videos) {
    const stem = f.replace(/\.(mp4|webm)$/i, "");
    const prev = byStem.get(stem);
    if (!prev || /\.mp4$/i.test(f)) byStem.set(stem, f);
  }
  return [...byStem.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([stem, f]) => {
      const posterName = files.find((x) => x.toLowerCase() === `${stem}.jpg`.toLowerCase());
      return {
        src: `/clips/${f}`,
        poster: posterName ? `/clips/${posterName}` : null,
      };
    });
}
