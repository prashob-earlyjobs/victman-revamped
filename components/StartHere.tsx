import Link from "next/link";
import { MediaAnnotations } from "@/components/core/MediaAnnotations";
import { mediaUrl } from "@/lib/media";
import { modalities } from "@/lib/modalities";

// Four modality entry points for the home page. Custom collection is omitted.
const startingPoints = [
  {
    slug: "egocentric-video-data-collection",
    href: "/data-types/egocentric-video",
    useCase: "First-person video of real tasks for activity and robotics models.",
    image: "/hero/15.jpg",
    tint: "bg-peach",
    iconClass: "text-peach-strong",
    tag: "Video · egocentric",
  },
  {
    slug: "indian-language-speech-data",
    href: "/data-types/indian-language-speech",
    useCase: "Scripted and conversational speech across Indian languages and places.",
    image: "/hero/16.jpg",
    tint: "bg-mint",
    iconClass: "text-mint-strong",
    tag: "Speech · audio",
  },
  {
    slug: "image-data-collection",
    href: "/data-types/image-data",
    useCase: "Photos of products, shelves, streets and documents on real phones.",
    image: "/hero/17.jpg",
    tint: "bg-sky",
    iconClass: "text-sky-strong",
    tag: "Images · shelves + streets",
  },
  {
    slug: "robotics-demonstration-data",
    href: "/data-types/robot-demonstration-data",
    useCase: "Human demonstrations of manipulation for imitation learning.",
    image: "/hero/18.jpg",
    tint: "bg-lilac",
    iconClass: "text-lilac-strong",
    tag: "Video · demonstration",
  },
] as const;

const icons = [
  <svg key="ego" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
    <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
    <circle cx="12" cy="13" r="3" />
  </svg>,
  <svg key="speech" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
    <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
    <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
    <line x1="12" x2="12" y1="19" y2="22" />
  </svg>,
  <svg key="image" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <circle cx="9" cy="9" r="2" />
    <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
  </svg>,
  <svg key="robot" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
    <rect x="3" y="11" width="18" height="10" rx="2" />
    <circle cx="12" cy="5" r="2" />
    <path d="M12 7v4" />
    <circle cx="8" cy="16" r="1" />
    <circle cx="16" cy="16" r="1" />
  </svg>,
];

export function StartHere() {
  const cards = startingPoints.flatMap((sp, i) => {
    const m = modalities.find((x) => x.slug === sp.slug);
    if (!m) return [];
    return [{ ...sp, name: m.name, icon: icons[i] }];
  });

  return (
    <section className="border-b border-line bg-paper py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="text-sm font-bold text-lilac-ink">Start here</p>
        <h2 className="mt-3 max-w-2xl text-4xl font-bold tracking-tight text-ink sm:text-5xl">
          Pick a starting point.
        </h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c) => (
            <Link
              key={c.slug}
              href={c.href}
              className={`group flex flex-col overflow-hidden rounded-3xl ${c.tint} transition-transform duration-300 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0`}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={mediaUrl(c.image)}
                  alt=""
                  className="media-vivid h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  loading="lazy"
                />
                <MediaAnnotations ratio={16 / 9} tag={c.tag} />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className={`flex h-10 w-10 items-center justify-center rounded-full bg-surface ${c.iconClass}`}>
                  {c.icon}
                </div>
                <h3 className="mt-4 text-base font-semibold text-ink">{c.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{c.useCase}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-ink group-hover:text-accent-deep">
                  Explore <span aria-hidden="true">→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
