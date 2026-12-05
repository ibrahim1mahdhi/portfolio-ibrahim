import { projects } from "@/data/projects";
import type { Project } from "@/types";

/** Public projects only — planned and in-progress projects are never exposed. */
export function getPublishedProjects(): Project[] {
  return projects
    .filter((p) => p.status === "published")
    .sort((a, b) => Number(b.featured) - Number(a.featured));
}

export function getPublishedProjectBySlug(slug: string): Project | undefined {
  return getPublishedProjects().find((p) => p.slug === slug);
}
