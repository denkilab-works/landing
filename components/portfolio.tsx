import Link from "next/link";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Card, CardContent } from "@/components/ui/card";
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
                <Link
                  href={`/${locale}/portfolio/${project.id}`}
                  className="block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Card className="overflow-hidden bg-card/50 border-border/50 hover:border-primary/50 transition-colors">
                    {project.image && (
                      <div className="relative aspect-video overflow-hidden">
                        <Image
                          src={project.image}
                          alt=""
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover transition-transform duration-500 hover:scale-105"
                        />
                      </div>
                    )}
                    <CardContent className="p-6">
                      <h3 className="text-xl font-bold mb-3">
                        {project.title}
                      </h3>
                      <p className="text-muted-foreground mb-4">
                        {project.description}
                      </p>
                      <ul className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <li
                            key={tag}
                            className="text-xs bg-secondary px-2 py-1 rounded-full"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
