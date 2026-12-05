import { Hammer } from "lucide-react";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { developmentAreas } from "@/data/projects";
import { getPublishedProjects } from "@/lib/projects";

export function Projects() {
  const published = getPublishedProjects();

  return (
    <section id="projects" className="border-y border-border bg-surface/40 py-24 sm:py-32">
      <div className="container-page">
        <SectionTitle eyebrow="Projects" title="Selected work" />

        {published.length > 0 ? (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {published.map((project, i) => (
              <Reveal as="li" key={project.id} delay={(i % 3) * 0.06}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </ul>
        ) : (
          <Reveal className="rounded-xl border border-dashed border-border-strong bg-surface px-6 py-14 text-center sm:px-12">
            <span className="mx-auto flex size-12 items-center justify-center rounded-xl border border-border bg-surface-2 text-primary">
              <Hammer className="size-5" aria-hidden="true" />
            </span>
            <h3 className="mt-6 text-2xl font-semibold tracking-tight">Building new things. Stay tuned.</h3>
            <p className="mx-auto mt-3 max-w-xl leading-relaxed text-muted">
              I&apos;m currently developing a collection of practical projects across Odoo ERP, DevOps, Cybersecurity
              and Data Science.
            </p>
            <p className="mt-2 font-mono text-xs text-subtle">New projects are currently under development.</p>
          </Reveal>
        )}

        <div className="mt-20">
          <Reveal>
            <h3 className="text-lg font-semibold tracking-tight">Areas of Development</h3>
            <p className="mt-2 text-sm text-muted">The domains my upcoming work focuses on.</p>
          </Reveal>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {developmentAreas.map((area, i) => (
              <Reveal
                as="li"
                key={area.category}
                delay={i * 0.06}
                className="group rounded-xl border border-border bg-surface p-6 transition-colors hover:border-primary/50"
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
