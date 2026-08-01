import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { PostCard } from "@/components/content/post-card";
import { GradientTitle } from "@/components/ui/gradient-title";
import { LOCALES, isLocale, type Locale } from "@/core/content/entities";
import { getAllPosts } from "@/server/content/queries";

type BlogPageProps = {
  params: Promise<{ locale: string }>;
};

function toLocale(raw: string): Locale {
  return isLocale(raw) ? raw : "en";
}

/**
 * I metadata erano statici e in inglese per tutte e tre le lingue: ora
 * derivano dal locale della richiesta.
 */
export async function generateMetadata({
  params,
}: BlogPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({
    locale: toLocale(locale),
    namespace: "blogIndex",
  });

  return {
    title: t("title"),
    description: t("metaDescription"),
  };
}

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function BlogPage({ params }: BlogPageProps) {
  const { locale: rawLocale } = await params;
  const locale = toLocale(rawLocale);

  // Senza questo `getTranslations()` legge il locale dalla richiesta, il che
  // rende la pagina dinamica e vanifica generateStaticParams.
  setRequestLocale(locale);

  const [posts, t] = await Promise.all([
    getAllPosts(locale),
    getTranslations("blogIndex"),
  ]);

  return (
    <div className="container py-24 md:py-32">
      <header className="flex flex-col items-center text-center mb-12 md:mb-16">
        <h1 className="text-4xl md:text-5xl font-bold font-heading tracking-tight mb-4">
          <GradientTitle text={t("title")} />
        </h1>
        <p className="text-lg text-muted-foreground max-w-3xl">
          {t("description")}
        </p>
      </header>

      {posts.length === 0 ? (
        <p className="text-center text-muted-foreground">{t("empty")}</p>
      ) : (
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {posts.map((post) => (
            <li key={post.id}>
              <PostCard post={post} showReadingTime />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
