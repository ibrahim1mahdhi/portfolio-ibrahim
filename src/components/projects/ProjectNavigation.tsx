import { ArrowLeft, ArrowRight, LayoutGrid } from "lucide-react";
import Link from "next/link";
import type { Project } from "@/types";

interface ProjectNavigationProps {
  previous?: Project;
  next?: Project;
}

export function ProjectNavigation({ previous, next }: ProjectNavigationProps) {
  return (
    <nav aria-label="Project navigation" className="border-t border-border pt-12">
      <div className="grid gap-4 sm:grid-cols-[1fr_auto_1fr] sm:items-stretch">
        {previous ? (
          <Link
            href={`/projects/${previous.slug}`}
            className="group rounded-xl border border-border bg-surface p-5 transition-colors hover:border-primary/50"
          >
            <span className="flex items-center gap-1.5 text-xs text-subtle">
              <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
              Previous project
            </span>
            <span className="mt-2 block font-medium">{previous.title}</span>
          </Link>
        ) : (
          <span className="hidden sm:block" />
        )}

        <Link
          href="/projects"
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-border px-5 py-4 text-sm font-medium text-muted transition-colors hover:border-primary/50 hover:text-foreground"
        >
          <LayoutGrid className="size-4" aria-hidden="true" /> Back to All Projects
        </Link>

        {next ? (
          <Link
            href={`/projects/${next.slug}`}
            className="group rounded-xl border border-border bg-surface p-5 text-right transition-colors hover:border-primary/50"
          >
            <span className="flex items-center justify-end gap-1.5 text-xs text-subtle">
              Next project
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
            <span className="mt-2 block font-medium">{next.title}</span>
          </Link>
        ) : (
          <span className="hidden sm:block" />
        )}
      </div>
    </nav>
  );
}
