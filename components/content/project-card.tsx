import Link from "next/link";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import type { ProjectMeta } from "@/core/content/entities";

type ProjectCardProps = {
  readonly project: ProjectMeta;
};

/**
 * Interface Adapters — card di un progetto.
 *
 * Estratta da components/portfolio.tsx quando e' nata la pagina indice: senza
 * di lei il markup della card sarebbe stato duplicato fra home e indice, la
 * stessa deriva che PostCard aveva gia' eliminato per gli articoli.
 *
 * E' un Server Component: la card e' statica, non serve JavaScript al client.
 */
export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      href={`/${project.locale}/portfolio/${project.id}`}
      className="block h-full rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <Card className="h-full overflow-hidden bg-card border-border/60 hover:border-primary/50 transition-colors">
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
          <h3 className="text-xl font-bold mb-3">{project.title}</h3>
          <p className="text-muted-foreground mb-4">{project.description}</p>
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
  );
}
