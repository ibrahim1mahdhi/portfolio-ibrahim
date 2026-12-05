import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { categoryIcons } from "@/components/projects/icons";
import { ProjectCover } from "@/components/projects/ProjectCover";
import { StatusBadge } from "@/components/projects/StatusBadge";
import { Badge } from "@/components/ui/Badge";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/client";
import { getProjectTags } from "@/lib/projects";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

export interface CardLabels {
  categories: Dictionary["categories"];
  status: Dictionary["status"];
  viewDetails: string;
  featured: string;
  github: string;
}

interface ProjectCardProps {
  project: Project;
  lang: Locale;
  labels: CardLabels;
  /** Large horizontal layout used for the featured project of the catalogue. */
  variant?: "default" | "featured";
}

const MAX_TAGS = 6;

export function ProjectCard({ project, lang, labels, variant = "default" }: ProjectCardProps) {
  const featured = variant === "featured";
  const tags = getProjectTags(project);
  const CategoryIcon = categoryIcons[project.category];
  const categoryLabel = labels.categories[project.category];
  const detailsHref = href(lang, `/projects/${project.slug}`);

  return (
    <article
      className={cn(
        "group relative flex h-full overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300",
        "hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10",
        featured ? "flex-col lg:grid lg:grid-cols-[1.25fr_1fr]" : "flex-col",
      )}
    >
      <div className="relative">
        <ProjectCover
          project={project}
          categoryLabel={categoryLabel}
          sizes={featured ? "(min-width: 1024px) 640px, 100vw" : "(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"}
          className={cn("border-b border-border", featured && "lg:aspect-auto lg:h-full lg:min-h-80 lg:border-r lg:border-b-0")}
          priority={featured}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"
        />
        <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/55 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
          <CategoryIcon className="size-3" aria-hidden="true" />
          {categoryLabel}
        </span>
        {featured && (
          <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-primary px-2.5 py-1 text-[11px] font-semibold text-white shadow-lg shadow-primary/30">
            <Sparkles className="size-3" aria-hidden="true" />
            {labels.featured}
          </span>
        )}
      </div>

      <div className={cn("flex flex-1 flex-col", featured ? "p-6 sm:p-8" : "p-6")}>
        <StatusBadge status={project.status} label={labels.status[project.status]} className="self-start" />

        <h3 className={cn("mt-4 font-semibold tracking-tight text-balance", featured ? "text-2xl sm:text-3xl" : "text-lg")}>
          <Link href={detailsHref} className="after:absolute after:inset-0 focus-visible:outline-none">
            {project.title}
          </Link>
        </h3>
        <p className={cn("mt-3 flex-1 leading-relaxed text-muted", featured ? "text-base" : "text-sm")}>
          {project.shortDescription}
        </p>

        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
          {tags.slice(0, MAX_TAGS).map((tech) => (
            <li key={tech}>
              <Badge>{tech}</Badge>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex items-center justify-between gap-4 border-t border-border pt-4">
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors group-hover:text-primary-hover">
            {labels.viewDetails}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </span>
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${labels.github} — ${project.title}`}
              className="relative z-10 inline-flex size-8 items-center justify-center rounded-lg border border-border text-muted transition-colors hover:border-primary/50 hover:text-foreground"
            >
              <SocialIcon platform="github" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
