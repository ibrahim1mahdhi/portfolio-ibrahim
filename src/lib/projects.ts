import { projects } from "@/data/projects";
import type { Project } from "@/types";

/** Public projects only — planned and in-progress projects are never exposed. Featured first. */
export function getPublishedProjects(): Project[] {
  return projects
    .filter((p) => p.status === "published")
    .sort((a, b) => Number(b.featured) - Number(a.featured));
}

export function getPublishedProjectBySlug(slug: string): Project | undefined {
  return getPublishedProjects().find((p) => p.slug === slug);
}

/** Previous / next published projects, in catalogue order. */
export function getAdjacentProjects(slug: string): { previous?: Project; next?: Project } {
  const list = getPublishedProjects();
  const index = list.findIndex((p) => p.slug === slug);
  if (index === -1) return {};
  return { previous: list[index - 1], next: list[index + 1] };
}

/** Flat, de-duplicated technology list (used by search and card tags). */
export function getProjectTechnologies(project: Project): string[] {
  return [...new Set(Object.values(project.technologies).flat())];
}

/** "2026-12" → "Dec 2026" */
export function formatMonth(value?: string): string | undefined {
  if (!value) return undefined;
  const [year, month] = value.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1)).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
