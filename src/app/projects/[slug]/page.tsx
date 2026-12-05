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
import { categoryLabels } from "@/data/projects";
import { getAdjacentProjects, getProjectTechnologies, getPublishedProjectBySlug, getPublishedProjects } from "@/lib/projects";

// Only published projects get a page; any other slug (planned, in-progress, unknown) is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getPublishedProjectBySlug(slug);
  if (!project) return {};

  const images = project.coverImage
    ? [{ url: project.coverImage.src, width: project.coverImage.width, height: project.coverImage.height, alt: project.coverImage.alt }]
    : undefined;

  return {
    title: project.title,
    description: project.shortDescription,
    keywords: [categoryLabels[project.category], ...getProjectTechnologies(project)],
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      type: "article",
      url: `/projects/${project.slug}`,
      title: `${project.title} · ${personal.name}`,
      description: project.shortDescription,
      images,
    },
    twitter: { card: "summary_large_image", title: project.title, description: project.shortDescription, images },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getPublishedProjectBySlug(slug);
  if (!project) notFound();

  const { previous, next } = getAdjacentProjects(project.slug);

  return (
    <article className="pt-28 pb-24 sm:pt-32">
      <div className="container-page">
        <ProjectHeader project={project} />
        <ProjectOverview project={project} />
        {project.features.length > 0 && <ProjectFeatures features={project.features} />}
        <TechnologyStack technologies={project.technologies} />
        {project.architecture && <ArchitectureSection architecture={project.architecture} />}

        <DetailSection id="screenshots" eyebrow="Gallery" title="Screenshots">
          <ScreenshotGallery screenshots={project.screenshots ?? []} />
        </DetailSection>

        {project.implementation && Object.keys(project.implementation).length > 0 && (
          <ImplementationSection implementation={project.implementation} />
        )}
        {project.challenges && project.challenges.length > 0 && <ChallengesSection challenges={project.challenges} />}
        {hasResults(project) && <ResultsSection project={project} />}
        {project.documentation && project.documentation.length > 0 && (
          <DocumentationSection documents={project.documentation} />
        )}

        <ProjectNavigation previous={previous} next={next} />
      </div>
    </article>
  );
}
