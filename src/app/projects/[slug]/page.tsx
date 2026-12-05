import { ArrowLeft, ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { categoryLabels } from "@/data/projects";
import { getPublishedProjectBySlug, getPublishedProjects } from "@/lib/projects";

// Only published projects get a page; any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getPublishedProjectBySlug(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.shortDescription,
    openGraph: { title: project.title, description: project.shortDescription },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getPublishedProjectBySlug(slug);
  if (!project) notFound();

  return (
    <article className="pt-32 pb-24">
      <div className="container-page max-w-4xl">
        <ButtonLink href="/#projects" variant="ghost" size="sm" className="-ml-3">
          <ArrowLeft /> All projects
        </ButtonLink>

        <p className="mt-8 font-mono text-xs tracking-wider text-accent uppercase">{categoryLabels[project.category]}</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{project.title}</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">{project.shortDescription}</p>

        {(project.githubUrl || project.demoUrl) && (
          <div className="mt-8 flex flex-wrap gap-3">
            {project.githubUrl && (
              <ButtonLink href={project.githubUrl} external variant="secondary">
                <SocialIcon platform="github" /> Source code
              </ButtonLink>
            )}
            {project.demoUrl && (
              <ButtonLink href={project.demoUrl} external>
                <ExternalLink /> Live demo
              </ButtonLink>
            )}
          </div>
        )}

        {project.image && (
          <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-xl border border-border bg-surface-2">
            <Image
              src={project.image}
              alt={`${project.title} screenshot`}
              fill
              priority
              sizes="(min-width: 896px) 896px, 100vw"
              className="object-cover"
            />
          </div>
        )}

        <div className="mt-12 grid gap-12 md:grid-cols-[1.4fr_1fr]">
          <section>
            <h2 className="text-lg font-semibold">Overview</h2>
            <p className="mt-3 leading-relaxed text-muted">{project.fullDescription}</p>

            <h2 className="mt-10 text-lg font-semibold">Features</h2>
            <ul className="mt-4 space-y-2">
              {project.features.map((f) => (
                <li key={f} className="flex gap-3 text-sm leading-relaxed text-muted">
                  <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-accent" />
                  {f}
                </li>
              ))}
            </ul>
          </section>
          <aside>
            <h2 className="text-lg font-semibold">Technologies</h2>
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {project.technologies.map((t) => (
                <li key={t}>
                  <Badge>{t}</Badge>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </article>
  );
}
