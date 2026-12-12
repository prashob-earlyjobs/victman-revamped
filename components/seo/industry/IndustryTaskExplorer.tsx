import Link from "next/link";
import { LazyVideo } from "@/components/LazyVideo";
import { placeholder } from "@/components/seo/media";
import { mediaUrl } from "@/lib/media";

export type IndustryTask = {
  key: string;
  name: string;
  businessType: string;
  href?: string;
};

type Category = { slug: string; name: string };
type Clip = { src: string; poster: string };

/**
 * Industry tasks: shared media panel + static task list.
 * Related category names are a calm label line, never filters.
 */
export function IndustryTaskExplorer({
  categories,
  tasks,
  video,
  image,
}: {
  categories: Category[];
  tasks: IndustryTask[];
  /** Optional shared clip for the stage. */
  video?: Clip;
  /** Optional still when there is no clip; never reuse builds/hero media from the caller. */
  image?: string;
}) {
  if (!tasks.length) return null;

  const related = categories.filter((cat) =>
    tasks.some((task) => task.key.startsWith(`${cat.slug}/`)),
  );
  const many = tasks.length > 8;
  const still = image;

  const media = (
    <div className="overflow-hidden rounded-3xl bg-ink ring-1 ring-line">
      <div className="relative aspect-[4/3] overflow-hidden">
        {video ? (
          <LazyVideo
            eager
            src={video.src}
            poster={video.poster}
            className="media-crop h-full w-full object-cover"
          />
        ) : still ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={mediaUrl(still)}
            alt=""
            className="media-crop h-full w-full object-cover"
            loading="lazy"
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={placeholder(1600, 900, "video")}
            alt=""
            className="h-full w-full object-cover"
            loading="lazy"
          />
        )}
      </div>
    </div>
  );

  const categoryLine =
    related.length > 0 ? (
      <p className="text-sm text-muted">
        {related.map((cat) => cat.name).join(" · ")}
      </p>
    ) : null;

  const list = many ? (
    <ul className="grid gap-3 md:grid-cols-2">
      {tasks.map((task) => (
        <li
          key={task.key}
          className="rounded-3xl bg-surface px-5 py-4 ring-1 ring-line"
        >
          {task.href ? (
            <Link
              href={task.href}
              className="text-base font-semibold text-ink transition-colors hover:text-accent-deep motion-reduce:transition-none"
            >
              {task.name} →
            </Link>
          ) : (
            <span className="text-base font-semibold text-ink">{task.name}</span>
          )}
          {task.businessType ? (
            <p className="mt-0.5 line-clamp-1 text-sm text-muted">
              {task.businessType}
            </p>
          ) : null}
        </li>
      ))}
    </ul>
  ) : (
    <ul className="divide-y divide-line overflow-hidden rounded-3xl bg-surface ring-1 ring-line">
      {tasks.map((task) => (
        <li key={task.key} className="px-5 py-4">
          {task.href ? (
            <Link
              href={task.href}
              className="text-base font-semibold text-ink transition-colors hover:text-accent-deep motion-reduce:transition-none"
            >
              {task.name} →
            </Link>
          ) : (
            <span className="text-base font-semibold text-ink">{task.name}</span>
          )}
          {task.businessType ? (
            <p className="mt-0.5 line-clamp-1 text-sm text-muted">
              {task.businessType}
            </p>
          ) : null}
        </li>
      ))}
    </ul>
  );

  if (many) {
    return (
      <div className="flex flex-col gap-8">
        {media}
        <div className="flex flex-col gap-4">
          {categoryLine}
          {list}
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-start">
      {media}
      <div className="flex flex-col gap-4">
        {categoryLine}
        {list}
      </div>
    </div>
  );
}
