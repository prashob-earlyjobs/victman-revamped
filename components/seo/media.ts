import { mediaUrl } from "@/lib/media";
import { placeholderSrc } from "@/lib/placeholder";

/** Placeholder media URLs — no real asset is reused across SEO pages. */
export function placeholder(
  w: number,
  h: number,
  kind: "img" | "video" = "img",
): string {
  return placeholderSrc(w, h, kind);
}

/** Resolve a SEO clip basename to mp4 + poster under /media/seo/. */
export function seoVideo(
  name: string | undefined,
): { src: string; poster: string } | undefined {
  if (!name) return undefined;
  return {
    src: mediaUrl(`/media/seo/${name}.mp4`),
    poster: mediaUrl(`/media/seo/${name}.jpg`),
  };
}
