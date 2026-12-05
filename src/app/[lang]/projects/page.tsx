import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import type { CardLabels } from "@/components/projects/ProjectCard";
import { ProjectCatalogue } from "@/components/projects/ProjectCatalogue";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { categoryOrder, projects as allProjects } from "@/data/projects";
import { alternates, href, ogLocales } from "@/i18n/config";
import { assertLocale, getDictionary } from "@/i18n";
import { getDevelopmentAreas, getPublishedProjects } from "@/lib/projects";

export async function generateMetadata({ params }: PageProps<"/[lang]/projects">): Promise<Metadata> {
  const lang = assertLocale((await params).lang);
  const t = getDictionary(lang).catalogue;
  return {
    title: t.metaTitle,
    description: t.subtitle,
    alternates: alternates(lang, "/projects"),
    openGraph: { title: t.metaTitle, description: t.subtitle, url: href(lang, "/projects"), locale: ogLocales[lang] },
  };
}

export default async function ProjectsPage({ params }: PageProps<"/[lang]/projects">) {
  const lang = assertLocale((await params).lang);
  const dict = getDictionary(lang);
  const t = dict.catalogue;
  const projects = getPublishedProjects(lang);
  const areas = getDevelopmentAreas(lang);

  // Real numbers straight from src/data/projects.ts.
  const stats = [
    { label: t.published, value: projects.length },
    { label: t.domains, value: categoryOrder.length },
    { label: t.inDevelopment, value: allProjects.filter((p) => p.status !== "published").length },
  ];

  const cardLabels: CardLabels = {
    categories: dict.categories,
    status: dict.status,
    viewDetails: t.viewDetails,
    featured: t.featured,
    github: dict.project.github,
  };

  return (
    <>
      <section className="relative overflow-hidden pt-28 pb-12 sm:pt-36">
        <div
          aria-hidden="true"
          className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_80%_70%_at_50%_0%,#000_35%,transparent_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-0 h-[380px] w-[620px] rounded-full bg-primary/10 blur-3xl"
        />
        <div className="container-page relative">
          <ButtonLink href={href(lang, "#projects")} variant="ghost" size="sm" className="-ml-3">
            <ArrowLeft /> {t.back}
          </ButtonLink>

          <div className="mt-8 grid items-end gap-10 lg:grid-cols-[1.4fr_1fr]">
            <Reveal>
              <Eyebrow className="mb-4">{t.eyebrow}</Eyebrow>
              <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">{t.title}</h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{t.subtitle}</p>
            </Reveal>

            <Reveal delay={0.1}>
              <dl className="grid grid-cols-3 divide-x divide-border overflow-hidden rounded-2xl border border-border bg-surface/80 backdrop-blur-sm">
                {stats.map((stat) => (
                  <div key={stat.label} className="px-4 py-5 text-center sm:px-6">
                    <dd className="font-mono text-3xl font-semibold text-foreground">{stat.value}</dd>
                    <dt className="mt-1 text-xs text-muted">{stat.label}</dt>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="container-page">
          <ProjectCatalogue projects={projects} lang={lang} dict={t} cardLabels={cardLabels} />
        </div>
      </section>

      <section className="border-t border-border bg-surface/40 py-20">
        <div className="container-page">
          <Reveal className="max-w-2xl">
            <Eyebrow className="mb-4">{t.inDevelopment}</Eyebrow>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{t.roadmapTitle}</h2>
            <p className="mt-3 text-muted">{t.roadmapText}</p>
          </Reveal>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {areas.map((area, i) => (
              <Reveal
                as="li"
                key={area.category}
                delay={i * 0.06}
                className="group relative overflow-hidden rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-primary/50"
              >
                <div
                  aria-hidden="true"
                  className="absolute -top-10 -right-10 size-28 rounded-full bg-primary/10 blur-2xl transition-opacity group-hover:opacity-100 sm:opacity-60"
                />
                <span className="relative flex size-10 items-center justify-center rounded-xl border border-border bg-surface-2 text-primary">
                  <area.icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="relative mt-5 font-medium">{area.title}</h3>
                <p className="relative mt-2 text-sm leading-relaxed text-muted">{area.description}</p>
                <ul className="relative mt-5 flex flex-wrap gap-1.5">
                  {area.focus.map((tech) => (
                    <li key={tech} className="rounded-md border border-border bg-background px-2 py-0.5 font-mono text-[11px] text-subtle">
                      {tech}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
