import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Badge } from "@/components/ui/badge";
import { BackLink } from "@/components/content/back-link";
import { LocaleSwitcher } from "@/components/content/locale-switcher";
import { LOCALES, isLocale, type Locale } from "@/core/content/entities";
import Link from "next/link";
import {
  getAllProjectIds,
  getPolicyLocales,
  getProject,
  getProjectLocales,
} from "@/server/content/queries";

type PortfolioPageProps = {
  params: Promise<{ slug: string; locale: string }>;
};

function toLocale(raw: string): Locale {
  return isLocale(raw) ? raw : "en";
}

export async function generateMetadata({
  params,
}: PortfolioPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = await getProject(slug, toLocale(locale));

  if (!project) return { title: "Project Not Found | DenkiLab" };

  const { meta } = project;

  return {
    title: `${meta.title} | DenkiLab Portfolio`,
    description: meta.description,
    openGraph: {
      title: meta.title,
      description: meta.description,
      type: "article",
      images: meta.image ? [{ url: meta.image }] : [],
    },
  };
}

export async function generateStaticParams() {
  const ids = await getAllProjectIds();
  return ids.flatMap((slug) => LOCALES.map((locale) => ({ slug, locale })));
}

export default async function PortfolioDetailPage({
  params,
}: PortfolioPageProps) {
  const { locale: rawLocale, slug } = await params;
  const locale = toLocale(rawLocale);

  // Vedi blog/page.tsx: senza, la pagina scivola nel rendering dinamico.
  setRequestLocale(locale);

  const project = await getProject(slug, locale);
  if (!project) notFound();

  const { meta, content } = project;
  const [availableLocales, policyLocales, t, tFooter] = await Promise.all([
    getProjectLocales(slug),
    // Il link alla privacy policy compare solo se il progetto ne ha davvero
    // una. Prima era un Client Component nel footer di OGNI pagina, che
    // leggeva il pathname per scoprirlo e confrontava con un elenco di app
    // hardcoded; qui il server sa gia' quale progetto sta servendo.
    getPolicyLocales(slug),
    getTranslations("content"),
    getTranslations("footer"),
  ]);

  return (
    <div className="container py-24 md:py-32 max-w-4xl">
      <BackLink href={`/${locale}/#portfolio`} label={t("backToPortfolio")} />

      <header className="mb-8">
        <h1 className="text-3xl md:text-5xl font-bold font-heading tracking-tight mb-4">
          {meta.title}
        </h1>

        <p className="text-lg text-muted-foreground mb-6">{meta.description}</p>

        <div className="flex flex-wrap items-center text-sm text-muted-foreground gap-x-6 gap-y-2">
          <LocaleSwitcher
            current={locale}
            available={availableLocales}
            hrefFor={(l) => `/${l}/portfolio/${slug}`}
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

      {meta.tags.length > 0 && (
        <ul className="flex flex-wrap gap-2 mb-8">
          {meta.tags.map((tag) => (
            <li key={tag}>
              <Badge variant="outline" className="bg-primary/10 text-primary">
                {tag}
              </Badge>
            </li>
          ))}
        </ul>
      )}

      <article className="prose prose-invert max-w-none mdx-content">
        {content}
      </article>

      {policyLocales.length > 0 && (
        <footer className="mt-12 pt-8 border-t border-border">
          <Link
            href={`/${locale}/privacy/${slug}`}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            {tFooter("privacy")}
          </Link>
        </footer>
      )}
    </div>
  );
}
