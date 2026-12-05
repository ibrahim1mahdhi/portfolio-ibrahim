import { ArrowLeft, CalendarDays, ExternalLink } from "lucide-react";
import { categoryIcons } from "@/components/projects/icons";
import { ProjectCover } from "@/components/projects/ProjectCover";
import { StatusBadge } from "@/components/projects/StatusBadge";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { href, type Locale } from "@/i18n/config";
import { formatMonth, type Dictionary } from "@/i18n";
import { getProjectTags } from "@/lib/projects";
import type { Project } from "@/types";

export function ProjectHeader({ project, lang, dict }: { project: Project; lang: Locale; dict: Dictionary }) {
  const t = dict.project;
  const start = formatMonth(project.startDate, lang);
  const end = formatMonth(project.endDate, lang);
  const period = start && end && start !== end ? `${start} — ${end}` : (start ?? end);
  const categoryLabel = dict.categories[project.category];
  const CategoryIcon = categoryIcons[project.category];

  return (
    <header className="pb-14">
      <ButtonLink href={href(lang, "/projects")} variant="ghost" size="sm" className="-ml-3">
        <ArrowLeft /> {t.allProjects}
      </ButtonLink>

      <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-2.5 py-0.5 text-xs font-medium text-accent">
              <CategoryIcon className="size-3.5" aria-hidden="true" />
              {categoryLabel}
            </span>
            <StatusBadge status={project.status} label={dict.status[project.status]} />
            {period && (
              <span className="inline-flex items-center gap-1.5 text-xs text-subtle">
                <CalendarDays className="size-3.5" aria-hidden="true" /> {period}
              </span>
            )}
          </div>

          <h1 className="mt-5 text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">{project.subtitle}</p>

          <ul className="mt-6 flex flex-wrap gap-1.5" aria-label={dict.catalogue.technologies}>
            {getProjectTags(project).map((tech) => (
              <li key={tech}>
                <Badge>{tech}</Badge>
              </li>
            ))}
          </ul>

          {(project.githubUrl || project.demoUrl) && (
            <div className="mt-8 flex flex-wrap gap-3">
              {project.githubUrl && (
                <ButtonLink href={project.githubUrl} external>
                  <SocialIcon platform="github" /> {t.github}
                </ButtonLink>
              )}
              {project.demoUrl && (
                <ButtonLink href={project.demoUrl} external variant="secondary">
                  <ExternalLink /> {t.demo}
                </ButtonLink>
              )}
            </div>
          )}
        </div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-primary/20 via-transparent to-accent/10 blur-2xl"
          />
          <ProjectCover
            project={project}
            categoryLabel={categoryLabel}
            priority
            sizes="(min-width: 1024px) 520px, 100vw"
            className="relative rounded-2xl border border-border shadow-2xl shadow-black/20"
          />
        </div>
      </div>
    </header>
  );
}
