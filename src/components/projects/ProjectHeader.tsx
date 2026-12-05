import { ArrowLeft, CalendarDays, ExternalLink } from "lucide-react";
import { ProjectCover } from "@/components/projects/ProjectCover";
import { StatusBadge } from "@/components/projects/StatusBadge";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { categoryLabels } from "@/data/projects";
import { formatMonth, getProjectTechnologies } from "@/lib/projects";
import type { Project } from "@/types";

export function ProjectHeader({ project }: { project: Project }) {
  const start = formatMonth(project.startDate);
  const end = formatMonth(project.endDate);
  const period = start && end && start !== end ? `${start} — ${end}` : (start ?? end);

  return (
    <header className="pb-12">
      <ButtonLink href="/projects" variant="ghost" size="sm" className="-ml-3">
        <ArrowLeft /> All projects
      </ButtonLink>

      <div className="mt-8 grid items-start gap-10 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs tracking-wider text-accent uppercase">
              {categoryLabels[project.category]}
            </span>
            <StatusBadge status={project.status} />
            {period && (
              <span className="inline-flex items-center gap-1.5 text-xs text-subtle">
                <CalendarDays className="size-3.5" aria-hidden="true" /> {period}
              </span>
            )}
          </div>

          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">{project.subtitle}</p>

          <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Technologies">
            {(project.tags?.length ? project.tags : getProjectTechnologies(project)).map((tech) => (
              <li key={tech}>
                <Badge>{tech}</Badge>
              </li>
            ))}
          </ul>

          {(project.githubUrl || project.demoUrl) && (
            <div className="mt-8 flex flex-wrap gap-3">
              {project.githubUrl && (
                <ButtonLink href={project.githubUrl} external>
                  <SocialIcon platform="github" /> GitHub Repository
                </ButtonLink>
              )}
              {project.demoUrl && (
                <ButtonLink href={project.demoUrl} external variant="secondary">
                  <ExternalLink /> Live Demo
                </ButtonLink>
              )}
            </div>
          )}
        </div>

        <ProjectCover
          project={project}
          priority
          sizes="(min-width: 1024px) 480px, 100vw"
          className="rounded-xl border border-border shadow-2xl shadow-black/10"
        />
      </div>
    </header>
  );
}
