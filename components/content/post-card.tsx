import Link from "next/link";
import Image from "next/image";
import { getFormatter, getTranslations } from "next-intl/server";
import { HiCalendar, HiClock } from "react-icons/hi2";
import type { PostMeta } from "@/core/content/entities";

type PostCardProps = {
  readonly post: PostMeta;
  /** Mostra il tempo di lettura: l'indice lo espone, l'anteprima in home no. */
  readonly showReadingTime?: boolean;
};

/**
 * Interface Adapters — card di un articolo.
 *
 * Era duplicata fra app/[locale]/blog/page.tsx e components/blog-preview.tsx
 * con markup quasi identico ma dettagli divergenti (una mostrava il tempo di
 * lettura, l'altra no; una troncava il titolo, l'altra no). Un solo componente
 * elimina la deriva.
 *
 * E' un Server Component: nessun JavaScript spedito al client per una card
 * che e' interamente statica.
 */
export async function PostCard({ post, showReadingTime = false }: PostCardProps) {
  const [t, format] = await Promise.all([
    getTranslations("content"),
    getFormatter(),
  ]);

  return (
    <Link
      href={`/${post.locale}/blog/${post.id}`}
      className="surface group flex h-full flex-col overflow-hidden rounded-sm border border-border bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {post.image && (
        <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-border bg-secondary">
          <Image
            src={post.image}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="surface-media object-cover"
          />
        </div>
      )}

      <div className="flex flex-1 flex-col gap-3 p-6">
        <h3 className="text-xl font-bold leading-snug line-clamp-2 [font-stretch:112%]">
          {post.title}
        </h3>
        <p className="text-muted-foreground line-clamp-2">{post.excerpt}</p>

        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 pt-3 text-xs text-muted-foreground">
          <span className="font-semibold uppercase tracking-wider text-primary">
            {post.category}
          </span>
          <span className="flex items-center gap-1">
            <HiCalendar className="h-3 w-3" aria-hidden="true" />
            <time dateTime={post.date}>
              {format.dateTime(new Date(post.date), {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </time>
          </span>
          {showReadingTime && (
            <span className="flex items-center gap-1">
              <HiClock className="h-3 w-3" aria-hidden="true" />
              {t("readingTime", { minutes: post.readingTimeMinutes })}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
