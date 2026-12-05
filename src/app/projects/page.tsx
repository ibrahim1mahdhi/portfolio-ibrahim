import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import { ProjectCatalogue } from "@/components/projects/ProjectCatalogue";
import { ButtonLink } from "@/components/ui/Button";
import { getPublishedProjects } from "@/lib/projects";

const description = "A collection of engineering projects across ERP, DevOps, Cybersecurity and Data Science.";

export const metadata: Metadata = {
  title: "My Projects",
  description,
  alternates: { canonical: "/projects" },
  openGraph: { title: "My Projects", description, url: "/projects" },
};

export default function ProjectsPage() {
  const projects = getPublishedProjects();

  return (
    <section className="relative pt-28 pb-24 sm:pt-36">
      <div
        aria-hidden="true"
        className="bg-grid pointer-events-none absolute inset-x-0 top-0 h-80 [mask-image:linear-gradient(to_bottom,#000,transparent)]"
      />
      <div className="container-page relative">
        <ButtonLink href="/#projects" variant="ghost" size="sm" className="-ml-3">
          <ArrowLeft /> Home
        </ButtonLink>

        <header className="mt-6 mb-12 max-w-2xl">
          <p className="mb-3 font-mono text-xs font-medium tracking-widest text-primary uppercase">
            <span className="text-accent">{"//"}</span> Portfolio
          </p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">My Projects</h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">{description}</p>
        </header>

        <ProjectCatalogue projects={projects} />
      </div>
    </section>
  );
}
