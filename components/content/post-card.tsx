import Link from "next/link";
import Image from "next/image";
import { getFormatter, getTranslations } from "next-intl/server";
import { HiCalendar, HiClock } from "react-icons/hi2";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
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
    <Card className="h-full overflow-hidden bg-card/50 border-border/50 hover:border-primary/50 transition-colors">
      <Link
        href={`/${post.locale}/blog/${post.id}`}
        className="block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-lg"
      >
        {post.image && (
          <div className="relative h-48 w-full overflow-hidden">
            <Image
              src={post.image}
              alt=""
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
        )}

        <CardHeader>
          <Badge
            variant="outline"
            className="w-fit bg-primary/10 text-primary mb-2"
          >
            {post.category}
          </Badge>
          <CardTitle className="text-xl line-clamp-2">{post.title}</CardTitle>
          <CardDescription className="line-clamp-2">
            {post.excerpt}
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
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
        </CardContent>
      </Link>
    </Card>
  );
}
