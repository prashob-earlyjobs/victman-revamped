import { heroImages, heroClips } from "@/lib/assets";
import { LazyVideo } from "@/components/LazyVideo";
import { mediaUrl } from "@/lib/media";

// Drifting mosaic of real-world captures for the hero right column.
// Real photos come from public/hero/; clips from public/clips/ when present.
const placeholders = [
  { cam: "CAM 01", label: "ego · kitchen · Pune" },
  { cam: "MIC 02", label: "speech · Tamil" },
  { cam: "CAM 03", label: "demo · fold towel" },
  { cam: "CAM 04", label: "ego · workshop · Surat" },
  { cam: "IMG 05", label: "image · kirana shelf" },
  { cam: "CAM 06", label: "ego · street vendor" },
  { cam: "CAM 07", label: "demo · pick and place" },
  { cam: "MIC 08", label: "speech · Hindi + English" },
  { cam: "CAM 09", label: "ego · tailoring · Jaipur" },
  { cam: "IMG 10", label: "image · documents" },
  { cam: "CAM 11", label: "ego · farm · Nashik" },
  { cam: "CAM 12", label: "demo · cooking roti" },
  { cam: "CAM 13", label: "ego · assembly line" },
  { cam: "MIC 14", label: "speech · Bengali" },
  { cam: "CAM 15", label: "ego · cleaning · home" },
];

const noise =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='0.35'/></svg>\")";

// Odd columns (1-indexed) drift up; even drift down. Speeds stay in the 40–60s band.
const durations = ["48s", "56s", "42s", "60s", "50s"];

const FEATURED_SRC = "/clips/01-kitchen-pov.mp4";
const FEATURED_POSTER = "/clips/01-kitchen-pov.jpg";
const PEER_SRC = "/clips/02-kneading-dough-pov.jpg";

export function HeroMosaic() {
  const imgs = heroImages();
  const clips = heroClips();
  const cols = 5;
  const perCol = 3;
  const cells = Array.from({ length: cols * perCol }, (_, i) => i);

  return (
    <div className="relative h-[420px] overflow-hidden rounded-3xl border border-line bg-surface lg:h-full lg:min-h-[560px]">
      {/* Drifting mosaic as background */}
      <div aria-hidden="true" className="mosaic-fade pointer-events-none absolute inset-0">
        <div className="absolute inset-[-4%] grid grid-cols-3 gap-2 md:grid-cols-5">
          {Array.from({ length: cols }, (_, c) => {
            const colTiles = cells.slice(c * perCol, c * perCol + perCol);
            // Repeat the column's tiles until each track copy has ≥8 tiles so
            // one copy always exceeds the mosaic height (lg min-h + 420px mobile).
            const minPerCopy = 8;
            const repeats = Math.ceil(minPerCopy / colTiles.length);
            const trackTiles = Array.from(
              { length: repeats * colTiles.length },
              (_, i) => colTiles[i % colTiles.length],
            );
            // Odd columns (1st, 3rd…) move up; even move down via reverse.
            const reverse = c % 2 === 1;
            return (
              <div
                key={c}
                className={`overflow-hidden ${c % 2 ? "-translate-y-[12%]" : "translate-y-[2%]"} ${c > 2 ? "hidden md:block" : ""}`}
              >
                <div
                  className={`mosaic-track flex flex-col ${reverse ? "mosaic-track-reverse" : ""}`}
                  style={{ "--mosaic-duration": durations[c] } as React.CSSProperties}
                >
                  {[0, 1].map((copy) => (
                    <div key={copy} className="flex flex-col gap-2 pb-2">
                      {trackTiles.map((i, ti) => {
                        const img = imgs.length ? imgs[i % imgs.length] : null;
                        const useClip = clips.length > 0 && i % 2 === 1;
                        const clip = useClip ? clips[Math.floor(i / 2) % clips.length] : null;
                        const p = placeholders[i];
                        const poster = clip?.poster ?? img ?? undefined;

                        return (
                          <div key={`${copy}-${ti}`} className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-accent-tint">
                            {clip ? (
                              <LazyVideo
                                src={mediaUrl(clip.src)}
                                poster={poster ? mediaUrl(poster) : undefined}
                                className="media-vivid h-full w-full object-cover"
                              />
                            ) : img ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img
                                src={mediaUrl(img)}
                                alt=""
                                className="media-vivid h-full w-full object-cover"
                                loading={ti < 6 && copy === 0 ? "eager" : "lazy"}
                              />
                            ) : (
                              <div
                                className="h-full w-full"
                                style={{
                                  backgroundImage: `${noise}, radial-gradient(120% 80% at ${20 + ((i * 37) % 60)}% ${30 + ((i * 23) % 50)}%, #ffecd2, #ebe6dc 55%, #faf8f3)`,
                                }}
                              >
                                <span className="absolute left-3 top-3 flex items-center gap-1.5 font-mono text-[10px] text-muted">
                                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                                  {p.cam}
                                </span>
                                <span className="absolute bottom-3 left-3 font-mono text-[10px] text-muted">{p.label}</span>
                                <span className="absolute left-[22%] top-[38%] h-[26%] w-[40%] rounded border border-dashed border-line" />
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Soft veil so the featured card reads clearly over the mosaic */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-paper/40" />

      {/* Featured annotated clip card + peeking peer tile */}
      <div className="relative z-10 flex h-full items-center justify-center p-4 sm:p-6">
        <div className="relative flex w-[90%] items-center justify-center">
          {/* Peer tile peeking behind (lg+) */}
          <div
            aria-hidden="true"
            className="absolute left-[8%] top-[6%] hidden w-[72%] overflow-hidden rounded-3xl bg-surface p-2 shadow-xl lg:block lg:rotate-[4deg]"
          >
            <div className="aspect-video overflow-hidden rounded-2xl bg-accent-tint">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={mediaUrl(PEER_SRC)}
                alt=""
                className="media-vivid h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>
          <div className="relative z-10 w-full lg:-rotate-2">
            <FeaturedClipCard />
          </div>
        </div>
      </div>
    </div>
  );
}

function FeaturedClipCard() {
  return (
    <div className="w-full rounded-3xl bg-surface p-3 shadow-2xl sm:p-4">
      {/* Relative wrapper: % positions scale with the video; overflow visible for outside callouts */}
      <div className="relative">
        <div className="aspect-video overflow-hidden rounded-2xl bg-accent-tint">
          <LazyVideo
            eager
            src={mediaUrl(FEATURED_SRC)}
            poster={mediaUrl(FEATURED_POSTER)}
            className="media-vivid h-full w-full object-cover"
          />
        </div>

        {/* Annotation layer matches the video box; callouts sit in card padding outside the picture */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-visible">
          {/* Bounding boxes + attached labels (all breakpoints) */}
          <div
            className="absolute rounded border-2 border-accent"
            style={{ left: "30%", top: "45%", width: "30%", height: "35%" }}
          >
            <span className="absolute -top-5 left-0 whitespace-nowrap rounded-full bg-accent px-1.5 py-0.5 text-[10px] font-semibold leading-none text-ink">
              Hands
            </span>
          </div>
          <div
            className="absolute rounded border-2 border-accent"
            style={{ left: "58%", top: "30%", width: "25%", height: "30%" }}
          >
            <span className="absolute -top-5 left-0 whitespace-nowrap rounded-full bg-accent px-1.5 py-0.5 text-[10px] font-semibold leading-none text-ink">
              Object
            </span>
          </div>

          {/* Connector lines + outside callouts (sm+ / 640px+) */}
          <svg
            className="absolute inset-0 hidden h-full w-full overflow-visible sm:block"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            {/* Hands box → Task callout above top-left edge */}
            <line
              x1="30"
              y1="45"
              x2="8"
              y2="-6"
              stroke="#ff9a1f"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
            {/* Object box → First-person callout beside bottom-right edge */}
            <line
              x1="83"
              y1="60"
              x2="106"
              y2="78"
              stroke="#ff9a1f"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          <span
            className="absolute hidden whitespace-nowrap rounded-full bg-accent px-2 py-0.5 text-[10px] font-semibold leading-none text-ink shadow-sm sm:block"
            style={{ left: "0%", top: "-18px" }}
          >
            Task · cooking step 2
          </span>
          <span
            className="absolute hidden whitespace-nowrap rounded-full bg-accent px-2 py-0.5 text-[10px] font-semibold leading-none text-ink shadow-sm sm:block"
            style={{ right: "-12px", bottom: "12%" }}
          >
            First-person · 1080p
          </span>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        <span className="rounded-full border border-line bg-paper px-2 py-0.5 text-[11px] text-muted">
          Pune · home kitchen
        </span>
        <span className="rounded-full border border-line bg-paper px-2 py-0.5 text-[11px] text-muted">
          Marathi
        </span>
        <span className="rounded-full border border-line bg-paper px-2 py-0.5 text-[11px] font-semibold text-mint-ink">
          Consent on record ✓
        </span>
      </div>
    </div>
  );
}
