import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { HiArrowRight } from "react-icons/hi2";
import { Button } from "@/components/ui/button";
import { ProjectCard } from "@/components/content/project-card";
import { GradientTitle } from "@/components/ui/gradient-title";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Locale } from "@/core/content/entities";
import { getAllProjects } from "@/server/content/queries";

/**
 * Interface Adapters — griglia dei progetti in home.
 *
 * Prima questo componente possedeva un array `projects` hardcoded in inglese
 * che duplicava — e contraddiceva — il frontmatter dei file in projects/. I
 * contenuti tradotti in projects/it e projects/fr esistevano gia' ma non
 * venivano mai mostrati: un visitatore italiano leggeva le descrizioni in
 * inglese. Ora la fonte di verita' e' una sola, il contenuto su disco.
 */
export async function Portfolio({ locale }: { readonly locale: Locale }) {
  const [projects, t] = await Promise.all([
    getAllProjects(locale),
    getTranslations("portfolio"),
  ]);

  if (projects.length === 0) return null;

  return (
    <section id="portfolio" className="py-20 md:py-28 w-full bg-secondary/20">
      <div className="container px-4 md:px-6">
        <SectionHeading
          title={<GradientTitle text={`${t("title")} Portfolio`} />}
          description={t("description")}
        />

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {projects.map((project, index) => (
            <li key={project.id}>
              <Reveal index={index}>
                <ProjectCard project={project} />
              </Reveal>
            </li>
          ))}
        </ul>

        <div className="flex justify-center mt-10">
          <Button asChild className="group">
            <Link href={`/${locale}/portfolio`}>
              {t("cta")}
              <HiArrowRight
                className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
