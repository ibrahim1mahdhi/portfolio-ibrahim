import { developmentAreas, projects } from "@/data/projects";
import { localize, type Locale } from "@/i18n/config";
import type { DevelopmentArea, Project } from "@/types";

/** Public projects only — planned and in-progress projects are never exposed. Featured first. */
export function getPublishedProjects(lang: Locale): Project[] {
  return localize(
    projects.filter((p) => p.status === "published").sort((a, b) => Number(b.featured) - Number(a.featured)),
    lang,
  );
}

export function getPublishedSlugs(): string[] {
  return projects.filter((p) => p.status === "published").map((p) => p.slug);
}

export function getPublishedProjectBySlug(slug: string, lang: Locale): Project | undefined {
  return getPublishedProjects(lang).find((p) => p.slug === slug);
}

/** Previous / next published projects, in catalogue order. */
export function getAdjacentProjects(slug: string, lang: Locale): { previous?: Project; next?: Project } {
  const list = getPublishedProjects(lang);
  const index = list.findIndex((p) => p.slug === slug);
  if (index === -1) return {};
  return { previous: list[index - 1], next: list[index + 1] };
}

export function getDevelopmentAreas(lang: Locale): DevelopmentArea[] {
  return localize(developmentAreas, lang);
}

/** Flat, de-duplicated technology list (used by search). */
export function getProjectTechnologies(project: Project): string[] {
  return [...new Set(Object.values(project.technologies).flat())];
}

/** Curated tags when provided, otherwise every technology. */
export function getProjectTags(project: Project): string[] {
  return project.tags?.length ? project.tags : getProjectTechnologies(project);
}
