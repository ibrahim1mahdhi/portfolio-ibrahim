import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArchitectureSection } from "@/components/projects/ArchitectureSection";
import { ChallengesSection } from "@/components/projects/ChallengesSection";
import { DetailSection } from "@/components/projects/DetailSection";
import { DocumentationSection } from "@/components/projects/DocumentationSection";
import { ImplementationSection } from "@/components/projects/ImplementationSection";
import { ProjectFeatures } from "@/components/projects/ProjectFeatures";
import { ProjectHeader } from "@/components/projects/ProjectHeader";
import { ProjectNavigation } from "@/components/projects/ProjectNavigation";
import { ProjectOverview } from "@/components/projects/ProjectOverview";
import { ResultsSection, hasResults } from "@/components/projects/ResultsSection";
import { ScreenshotGallery } from "@/components/projects/ScreenshotGallery";
import { TechnologyStack } from "@/components/projects/TechnologyStack";
import { personal } from "@/data/personal";
import { alternates, href, locales, ogLocales } from "@/i18n/config";
import { assertLocale, getDictionary } from "@/i18n";
import {
  getAdjacentProjects,
  getProjectTechnologies,
  getPublishedProjectBySlug,
  getPublishedSlugs,
} from "@/lib/projects";

// Only published projects get a page; any other slug (planned, in-progress, unknown) is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => getPublishedSlugs().map((slug) => ({ lang, slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/projects/[slug]">): Promise<Metadata> {
  const { lang: rawLang, slug } = await params;
  const lang = assertLocale(rawLang);
  const project = getPublishedProjectBySlug(slug, lang);
  if (!project) return {};

  const images = project.coverImage
    ? [{ url: project.coverImage.src, width: project.coverImage.width, height: project.coverImage.height, alt: project.coverImage.alt }]
    : undefined;

  return {
    title: project.title,
    description: project.shortDescription,
    keywords: [getDictionary(lang).categories[project.category], ...getProjectTechnologies(project)],
    alternates: alternates(lang, `/projects/${project.slug}`),
    openGraph: {
      type: "article",
      url: href(lang, `/projects/${project.slug}`),
      title: `${project.title} · ${personal.name}`,
      description: project.shortDescription,
      locale: ogLocales[lang],
      images,
    },
    twitter: { card: "summary_large_image", title: project.title, description: project.shortDescription, images },
  };
}

export default async function ProjectPage({ params }: PageProps<"/[lang]/projects/[slug]">) {
  const { lang: rawLang, slug } = await params;
  const lang = assertLocale(rawLang);
  const project = getPublishedProjectBySlug(slug, lang);
  if (!project) notFound();

  const dict = getDictionary(lang);
  const t = dict.project;
  const { previous, next } = getAdjacentProjects(project.slug, lang);

  return (
    <article className="relative pt-28 pb-24 sm:pt-32">
      <div
        aria-hidden="true"
        className="bg-grid pointer-events-none absolute inset-x-0 top-0 h-[520px] [mask-image:radial-gradient(ellipse_80%_70%_at_50%_0%,#000_30%,transparent_100%)]"
      />
      <div className="container-page relative">
        <ProjectHeader project={project} lang={lang} dict={dict} />
        <ProjectOverview project={project} t={t} />
        {project.features.length > 0 && <ProjectFeatures features={project.features} t={t} />}
        <TechnologyStack technologies={project.technologies} t={t} />
        {project.architecture && <ArchitectureSection architecture={project.architecture} t={t} lightbox={dict.lightbox} />}

        <DetailSection id="screenshots" eyebrow={t.gallery.eyebrow} title={t.gallery.title}>
          <ScreenshotGallery
            screenshots={project.screenshots ?? []}
            labels={{
              soonTitle: t.screenshotsSoonTitle,
              soonText: t.screenshotsSoonText,
              open: t.openScreenshot,
              categories: t.screenshotCategories,
              lightbox: dict.lightbox,
            }}
          />
        </DetailSection>

        {project.implementation && Object.keys(project.implementation).length > 0 && (
          <ImplementationSection implementation={project.implementation} t={t} />
        )}
        {project.challenges && project.challenges.length > 0 && <ChallengesSection challenges={project.challenges} t={t} />}
        {hasResults(project) && <ResultsSection project={project} t={t} />}
        {project.documentation && project.documentation.length > 0 && (
          <DocumentationSection documents={project.documentation} t={t} />
        )}

        <ProjectNavigation previous={previous} next={next} lang={lang} t={t} />
      </div>
    </article>
  );
}
