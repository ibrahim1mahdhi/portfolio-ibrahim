import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ProjectCover } from "@/components/projects/ProjectCover";
import { StatusBadge } from "@/components/projects/StatusBadge";
import { Badge } from "@/components/ui/Badge";
import { categoryLabels } from "@/data/projects";
import { getProjectTechnologies } from "@/lib/projects";
import type { Project } from "@/types";

const MAX_TAGS = 6;

export function ProjectCard({ project }: { project: Project }) {
  const curated = Boolean(project.tags?.length);
  const technologies = curated ? project.tags! : getProjectTechnologies(project);
  const extra = curated ? 0 : technologies.length - MAX_TAGS;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5">
      <ProjectCover
        project={project}
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        className="border-b border-border"
      />

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-3">
          <p className="font-mono text-xs tracking-wider text-accent uppercase">{categoryLabels[project.category]}</p>
          <StatusBadge status={project.status} />
        </div>

        <h3 className="mt-3 text-lg font-semibold tracking-tight text-balance">
          <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{project.shortDescription}</p>

        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
          {technologies.slice(0, MAX_TAGS).map((tech) => (
            <li key={tech}>
              <Badge>{tech}</Badge>
            </li>
          ))}
          {extra > 0 && (
            <li>
              <Badge className="text-subtle">+{extra}</Badge>
            </li>
          )}
        </ul>

        <span className="mt-6 inline-flex items-center gap-1.5 border-t border-border pt-4 text-sm font-medium text-primary transition-colors group-hover:text-primary-hover">
          View Details
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
      </div>
    </article>
  );
}
