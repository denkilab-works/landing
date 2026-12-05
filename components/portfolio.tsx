import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { HiArrowRight } from "react-icons/hi2";
import { ProjectCard } from "@/components/content/project-card";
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
    <section id="portfolio" className="py-24 md:py-32 w-full">
      <div className="container">
        <SectionHeading
          title={`${t("title")} Portfolio`}
          description={t("description")}
        />

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {projects.map((project) => (
            <li key={project.id}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>

        <div className="mt-10">
          <Link href={`/${locale}/portfolio`} className="hv-link">
            {t("cta")}
            <HiArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
