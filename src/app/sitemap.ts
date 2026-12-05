import type { MetadataRoute } from "next";
import { personal } from "@/data/personal";
import { href, locales } from "@/i18n/config";
import { getPublishedSlugs } from "@/lib/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    { path: "", priority: 1 },
    { path: "/projects", priority: 0.9 },
    ...getPublishedSlugs().map((slug) => ({ path: `/projects/${slug}`, priority: 0.8 })),
  ];

  return paths.flatMap(({ path, priority }) =>
    locales.map((lang) => ({
      url: `${personal.siteUrl}${href(lang, path)}`,
      changeFrequency: "monthly" as const,
      priority,
      alternates: {
        languages: Object.fromEntries(locales.map((l) => [l, `${personal.siteUrl}${href(l, path)}`])),
      },
    })),
  );
}
