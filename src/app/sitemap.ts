import type { MetadataRoute } from "next";
import { personal } from "@/data/personal";
import { getPublishedProjects } from "@/lib/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: personal.siteUrl, changeFrequency: "monthly", priority: 1 },
    ...getPublishedProjects().map((p) => ({
      url: `${personal.siteUrl}/projects/${p.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
