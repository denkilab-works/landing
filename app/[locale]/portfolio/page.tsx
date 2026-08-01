import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ProjectCard } from "@/components/content/project-card";
import { GradientTitle } from "@/components/ui/gradient-title";
import { LOCALES, isLocale, type Locale } from "@/core/content/entities";
import { getAllProjects } from "@/server/content/queries";

type PortfolioPageProps = {
  params: Promise<{ locale: string }>;
};

function toLocale(raw: string): Locale {
  return isLocale(raw) ? raw : "en";
}

export async function generateMetadata({
  params,
}: PortfolioPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({
    locale: toLocale(locale),
    namespace: "portfolioIndex",
  });

  return {
    title: t("title"),
    description: t("metaDescription"),
  };
}

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

/**
 * Frameworks & Drivers — indice dei progetti.
 *
 * Esisteva `portfolio/[slug]` ma non la sua pagina indice: i progetti erano
 * raggiungibili solo dall'ancora `#portfolio` in home, quindi da ogni pagina
 * interna (blog, articolo, privacy) il link "Portfolio" rimandava alla home
 * invece che ai progetti. Gemella di blog/page.tsx: stessa forma, stessa
 * gestione della collezione vuota.
 */
export default async function PortfolioPage({ params }: PortfolioPageProps) {
  const { locale: rawLocale } = await params;
  const locale = toLocale(rawLocale);

  // Vedi blog/page.tsx: senza, la pagina scivola nel rendering dinamico.
  setRequestLocale(locale);

  const [projects, t] = await Promise.all([
    getAllProjects(locale),
    getTranslations("portfolioIndex"),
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

      {projects.length === 0 ? (
        <p className="text-center text-muted-foreground">{t("empty")}</p>
      ) : (
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {projects.map((project) => (
            <li key={project.id}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
