import { places, type Place } from "@/lib/places";
import { LazyVideo } from "@/components/LazyVideo";
import { mediaUrl } from "@/lib/media";

// Shorter rows than before (6 tiles), so durations are scaled to keep the same drift speed.
const durations = ["26s", "32s", "38s"] as const;
const PER_ROW = 6;

function PlaceTile({ place }: { place: Place }) {
  const box = place.annotation;
  const hasMedia = Boolean(place.clip || place.image);

  return (
    <div className="relative aspect-video w-[min(78vw,360px)] shrink-0 overflow-hidden rounded-2xl bg-accent-tint">
      {place.clip && place.image ? (
        <LazyVideo
          src={mediaUrl(place.clip)}
          poster={mediaUrl(place.image)}
          className="media-vivid h-full w-full object-cover"
        />
      ) : place.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={mediaUrl(place.image)}
          alt=""
          className="media-vivid h-full w-full object-cover"
          loading="lazy"
        />
      ) : null}
      {box && hasMedia ? (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div
            className="absolute rounded border-2 border-accent"
            style={{
              left: `${box.left}%`,
              top: `${box.top}%`,
              width: `${box.width}%`,
              height: `${box.height}%`,
            }}
          >
            <span className="absolute left-0 top-0 -translate-y-[calc(100%+2px)] whitespace-nowrap rounded-full bg-accent px-1.5 py-0.5 text-[10px] font-semibold leading-none text-ink">
              {box.label}
            </span>
          </div>
        </div>
      ) : null}
      <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs text-ink">
        {place.label}
      </span>
    </div>
  );
}

export function PlaceMarquee() {
  return (
    <div className="mt-10 flex flex-col gap-4" aria-hidden="true">
      {durations.map((duration, row) => {
        // Disjoint slice per row, so no tile repeats across rows.
        const rowPlaces = places.slice(row * PER_ROW, row * PER_ROW + PER_ROW);
        return (
          <div
            key={duration}
            className="place-marquee-mask overflow-hidden"
          >
            <div
              className="place-marquee-track flex w-max"
              style={{ "--marquee-duration": duration } as React.CSSProperties}
            >
              {[0, 1].map((copy) => (
                <div key={copy} className="flex gap-4 pr-4">
                  {rowPlaces.map((place) => (
                    <PlaceTile
                      key={`${copy}-${place.label}`}
                      place={place}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
