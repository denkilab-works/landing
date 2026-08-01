import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import { getFormatter, getTranslations, setRequestLocale } from "next-intl/server";
import { HiCalendar, HiClock, HiTag } from "react-icons/hi2";
import { Badge } from "@/components/ui/badge";
import { BackLink } from "@/components/content/back-link";
import { LocaleSwitcher } from "@/components/content/locale-switcher";
import { LOCALES, isLocale, type Locale } from "@/core/content/entities";
import { getAllPostIds, getPost, getPostLocales } from "@/server/content/queries";

type BlogPostPageProps = {
  params: Promise<{ slug: string; locale: string }>;
};

/** Restringe il parametro di rotta grezzo a un locale supportato. */
function toLocale(raw: string): Locale {
  return isLocale(raw) ? raw : "en";
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = await getPost(slug, toLocale(locale));

  if (!post) return { title: "Post Not Found | DenkiLab" };

  const { meta } = post;

  return {
    title: `${meta.title} | DenkiLab Blog`,
    description: meta.excerpt,
    openGraph: {
      title: meta.title,
      description: meta.excerpt,
      type: "article",
      authors: [meta.author],
      publishedTime: meta.date,
      images: meta.image ? [{ url: meta.image }] : [],
    },
  };
}

/**
 * Enumera ogni combinazione slug/locale da prerenderizzare.
 *
 * Prima questa funzione partiva da `getAllPosts()` senza argomenti, quindi dal
 * solo locale di default: un post esistente unicamente in it/ o fr/ non veniva
 * mai generato staticamente. Ora parte dagli id di tutta la collezione.
 */
export async function generateStaticParams() {
  const ids = await getAllPostIds();
  return ids.flatMap((slug) => LOCALES.map((locale) => ({ slug, locale })));
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { locale: rawLocale, slug } = await params;
  const locale = toLocale(rawLocale);

  // Vedi blog/page.tsx: senza, la pagina scivola nel rendering dinamico.
  setRequestLocale(locale);

  const post = await getPost(slug, locale);
  if (!post) notFound();

  const { meta, content } = post;
  const [availableLocales, t, format] = await Promise.all([
    getPostLocales(slug),
    getTranslations("content"),
    getFormatter(),
  ]);

  return (
    <div className="container py-24 md:py-32 max-w-4xl">
      <BackLink href={`/${locale}/blog`} label={t("backToBlog")} />

      <header className="mb-8">
        <Badge variant="outline" className="bg-primary/10 text-primary mb-4">
          {meta.category}
        </Badge>

        <h1 className="text-3xl md:text-5xl font-bold font-heading tracking-tight mb-4">
          {meta.title}
        </h1>

        <div className="flex flex-wrap items-center text-sm text-muted-foreground gap-x-6 gap-y-2">
          <div className="flex items-center gap-1">
            <HiCalendar className="h-4 w-4" aria-hidden="true" />
            {/* Data formattata secondo il locale, non piu' la stringa grezza
                del frontmatter. */}
            <time dateTime={meta.date}>
              {format.dateTime(new Date(meta.date), {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </time>
          </div>
          <div className="flex items-center gap-1">
            <HiClock className="h-4 w-4" aria-hidden="true" />
            <span>{t("readingTime", { minutes: meta.readingTimeMinutes })}</span>
          </div>
          <span>{t("by", { author: meta.author })}</span>
          <LocaleSwitcher
            current={locale}
            available={availableLocales}
            hrefFor={(l) => `/${l}/blog/${slug}`}
          />
        </div>
      </header>

      {meta.image && (
        <div className="relative h-[300px] md:h-[400px] w-full overflow-hidden rounded-lg mb-8">
          <Image
            src={meta.image}
            alt=""
            fill
            sizes="(max-width: 896px) 100vw, 896px"
            className="object-cover"
            priority
          />
        </div>
      )}

      <article className="prose prose-invert max-w-none mdx-content">
        {content}
      </article>

      {meta.tags.length > 0 && (
        <footer className="mt-12 pt-8 border-t border-border">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <HiTag className="h-4 w-4" aria-hidden="true" />
            <span>{t("tags")}:</span>
            <ul className="flex flex-wrap gap-2">
              {meta.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </div>
        </footer>
      )}
    </div>
  );
}
