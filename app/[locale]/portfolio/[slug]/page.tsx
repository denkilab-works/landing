import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getProjectBySlug, getAllProjects, getProjectLocales } from "@/lib/portfolio";
import { Badge } from "@/components/ui/badge";
import { HiArrowLeft, HiLanguage } from "react-icons/hi2";
import { locales } from "@/i18n/config";

type PortfolioPageProps = {
  params: Promise<{ slug: string; locale: string }>;
};

export async function generateMetadata({
  params,
}: PortfolioPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = await getProjectBySlug(slug, locale);

  if (!project) {
    return { title: "Project Not Found | DenkiLab" };
  }

  return {
    title: `${project.title} | DenkiLab Portfolio`,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      type: "article",
      images: project.image ? [{ url: project.image }] : [],
    },
  };
}

export async function generateStaticParams() {
  const projects = await getAllProjects();

  return projects.flatMap((project) =>
    locales.map((locale) => ({
      slug: project.slug,
      locale,
    }))
  );
}

export default async function PortfolioDetailPage({ params }: PortfolioPageProps) {
  const { locale, slug } = await params;
  const project = await getProjectBySlug(slug, locale);
  const availableLocales = getProjectLocales(slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="container py-24 md:py-32 max-w-4xl">
      <div className="mb-8">
        <Link
          href={`/${locale}/#portfolio`}
          className="flex items-center text-muted-foreground hover:text-foreground mb-8"
        >
          <HiArrowLeft className="mr-2 h-4 w-4" />
          Back to portfolio
        </Link>

        <h1 className="text-3xl md:text-5xl font-bold font-heading tracking-tight mb-4">
          {project.title}
        </h1>

        <p className="text-lg text-muted-foreground mb-6">
          {project.description}
        </p>

        <div className="flex flex-wrap items-center text-sm text-muted-foreground mb-8 gap-x-6 gap-y-2">
          {availableLocales.length > 1 && (
            <div className="flex space-x-2 items-center">
              <HiLanguage className="h-4 w-4 text-muted-foreground" />
              <div className="text-sm text-muted-foreground">
                {availableLocales.map((availLocale, i) => (
                  <span key={availLocale} className="inline-block">
                    {i > 0 && ", "}
                    <Link
                      href={`/${availLocale}/portfolio/${slug}`}
                      className={`hover:text-primary ${
                        availLocale === locale ? "font-medium" : ""
                      }`}
                    >
                      {availLocale.toUpperCase()}
                    </Link>
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {project.image && (
          <div className="relative h-[300px] md:h-[400px] w-full overflow-hidden rounded-lg mb-8">
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover"
            />
          </div>
        )}

        <div className="flex flex-wrap gap-2 mb-8">
          {project.tags.map((tag) => (
            <Badge key={tag} variant="outline" className="bg-primary/10 text-primary">
              {tag}
            </Badge>
          ))}
        </div>
      </div>

      <article className="prose prose-invert max-w-none mdx-content">
        {project.content}
      </article>
    </div>
  );
}
