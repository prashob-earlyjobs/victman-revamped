const MEDIA_PREFIXES = ["/media/", "/hero/", "/clips/", "/about/"] as const;

/** Resolve a public media path to Cloudinary when NEXT_PUBLIC_MEDIA_BASE is set. */
export function mediaUrl(path: string): string {
  if (
    typeof path !== "string" ||
    !MEDIA_PREFIXES.some((prefix) => path.startsWith(prefix)) ||
    /\.json$/i.test(path)
  ) {
    return path;
  }

  const base = process.env.NEXT_PUBLIC_MEDIA_BASE;
  if (!base) return path;

  if (/\.(mp4|webm)$/i.test(path)) {
    return `${base}/video/upload/q_auto${path}`;
  }
  return `${base}/image/upload/f_auto,q_auto${path}`;
}
