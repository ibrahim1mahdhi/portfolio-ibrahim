import { ArrowRight, Hammer } from "lucide-react";
import { ProjectCard, type CardLabels } from "@/components/projects/ProjectCard";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n";
import { getDevelopmentAreas, getPublishedProjects } from "@/lib/projects";

const HOME_LIMIT = 3;

export function Projects({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const t = dict.projectsSection;
  const published = getPublishedProjects(lang);
  const areas = getDevelopmentAreas(lang);
  const cardLabels: CardLabels = {
    categories: dict.categories,
    status: dict.status,
    viewDetails: dict.catalogue.viewDetails,
    featured: dict.catalogue.featured,
    github: dict.project.github,
  };

  return (
    <section id="projects" className="border-y border-border bg-surface/40 py-24 sm:py-32">
      <div className="container-page">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionTitle eyebrow={t.eyebrow} title={t.title} description={t.description} className="mb-0 md:mb-12" />
          {published.length > 0 && (
            <Reveal className="mb-10 md:mb-12">
              <ButtonLink href={href(lang, "/projects")} variant="secondary">
                {t.viewAll} <ArrowRight />
              </ButtonLink>
            </Reveal>
          )}
        </div>

        {published.length > 0 ? (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {published.slice(0, HOME_LIMIT).map((project, i) => (
              <Reveal as="li" key={project.id} delay={(i % 3) * 0.06}>
                <ProjectCard project={project} lang={lang} labels={cardLabels} />
              </Reveal>
            ))}
            {published.length < HOME_LIMIT && (
              <Reveal
                as="li"
                delay={0.1}
                className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border-strong px-6 py-12 text-center"
              >
                <Hammer className="size-5 text-primary" aria-hidden="true" />
                <p className="mt-4 font-medium">{t.moreTitle}</p>
                <p className="mt-1 max-w-xs text-sm text-muted">{t.moreText}</p>
              </Reveal>
            )}
          </ul>
        ) : (
          <Reveal className="rounded-2xl border border-dashed border-border-strong bg-surface px-6 py-14 text-center sm:px-12">
            <span className="mx-auto flex size-12 items-center justify-center rounded-xl border border-border bg-surface-2 text-primary">
              <Hammer className="size-5" aria-hidden="true" />
            </span>
            <h3 className="mt-6 text-2xl font-semibold tracking-tight">{t.emptyTitle}</h3>
            <p className="mx-auto mt-3 max-w-xl leading-relaxed text-muted">{t.emptyText}</p>
            <p className="mt-2 font-mono text-xs text-subtle">{t.emptyNote}</p>
          </Reveal>
        )}

        <div className="mt-20">
          <Reveal>
            <h3 className="text-lg font-semibold tracking-tight">{t.areasTitle}</h3>
            <p className="mt-2 text-sm text-muted">{t.areasText}</p>
          </Reveal>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {areas.map((area, i) => (
              <Reveal
                as="li"
                key={area.category}
                delay={i * 0.06}
                className="group rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-primary/50"
              >
                <area.icon className="size-5 text-primary" aria-hidden="true" />
                <h4 className="mt-4 font-medium">{area.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted">{area.description}</p>
                <p className="mt-4 font-mono text-xs text-subtle">{area.focus.join(" · ")}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
