import Link from "next/link";
import Image from "next/image";
import { HiArrowUpRight } from "react-icons/hi2";
import type { ProjectMeta } from "@/core/content/entities";

type ProjectCardProps = {
  readonly project: ProjectMeta;
};

/**
 * Interface Adapters — card di un progetto, condivisa fra home e indice.
 *
 * Lo screenshot comanda: occupa la parte alta a filo dei bordi, il titolo
 * espanso sotto. Server Component, nessun JavaScript al client.
 */
export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      href={`/${project.locale}/portfolio/${project.id}`}
      className="surface group flex h-full flex-col overflow-hidden rounded-sm border border-border bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      {project.image && (
        <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-secondary">
          <Image
            src={project.image}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="surface-media object-cover"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col gap-4 p-6 md:p-8">
        <div className="flex items-start justify-between gap-4">
          <h3 className="display text-2xl md:text-3xl">{project.title}</h3>
          <HiArrowUpRight
            className="mt-1 size-6 shrink-0 text-muted-foreground transition-[color,transform] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
            aria-hidden="true"
          />
        </div>
        <p className="text-muted-foreground leading-relaxed">{project.description}</p>
        <ul className="mt-auto flex flex-wrap gap-2 pt-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="hv-label rounded-sm border border-border px-2 py-1"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </Link>
  );
}
