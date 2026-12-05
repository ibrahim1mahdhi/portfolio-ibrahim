"use client";

import { Hammer, SearchX } from "lucide-react";
import { useMemo, useState } from "react";
import { ProjectFilters, type CategoryFilter } from "@/components/projects/ProjectFilters";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { ProjectSearch } from "@/components/projects/ProjectSearch";
import { Button } from "@/components/ui/Button";
import { categoryOrder } from "@/data/projects";
import { getProjectTechnologies } from "@/lib/projects";
import type { Project } from "@/types";

/** Lowercase, strip accents and punctuation, so "CI/CD" matches "cicd", "ci/cd" and "ci cd". */
function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/[^a-z0-9+#.\s]/g, "");
}

function matches(project: Project, query: string) {
  if (!query) return true;
  const text = normalize([project.title, ...getProjectTechnologies(project)].join(" "));
  // Search both the spaced and the joined form of the text.
  const haystack = `${text} ${text.replace(/\s+/g, "")}`;
  return normalize(query)
    .split(/\s+/)
    .filter(Boolean)
    .every((term) => haystack.includes(term));
}

/** Client-side search + category filter over the (already published-only) project list. */
export function ProjectCatalogue({ projects }: { projects: Project[] }) {
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [query, setQuery] = useState("");

  const searched = useMemo(() => projects.filter((p) => matches(p, query.trim())), [projects, query]);
  const visible = category === "all" ? searched : searched.filter((p) => p.category === category);

  const counts = useMemo(() => {
    const base = { all: searched.length } as Record<CategoryFilter, number>;
    for (const c of categoryOrder) base[c] = searched.filter((p) => p.category === c).length;
    return base;
  }, [searched]);

  if (projects.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-border-strong bg-surface px-6 py-16 text-center">
        <span className="mx-auto flex size-12 items-center justify-center rounded-xl border border-border bg-surface-2 text-primary">
          <Hammer className="size-5" aria-hidden="true" />
        </span>
        <h2 className="mt-6 text-xl font-semibold tracking-tight">Building new things. Stay tuned.</h2>
        <p className="mx-auto mt-3 max-w-md text-muted">New projects are currently under development.</p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <ProjectFilters value={category} counts={counts} onChange={setCategory} />
        <ProjectSearch value={query} onChange={setQuery} />
      </div>

      <p className="sr-only" aria-live="polite">
        {visible.length} project{visible.length === 1 ? "" : "s"} shown
      </p>

      {visible.length > 0 ? (
        <ProjectGrid
          projects={visible}
          footer={
            category === "all" && !query.trim() ? (
              <div className="flex h-full min-h-64 flex-col items-center justify-center rounded-xl border border-dashed border-border-strong px-6 py-12 text-center">
                <Hammer className="size-5 text-primary" aria-hidden="true" />
                <p className="mt-4 font-medium">More projects in development</p>
                <p className="mt-1 max-w-xs text-sm text-muted">
                  New work in Odoo, DevOps, Cybersecurity and Data Science is on the way.
                </p>
              </div>
            ) : undefined
          }
        />
      ) : (
        <div className="rounded-xl border border-dashed border-border-strong bg-surface px-6 py-14 text-center">
          <SearchX className="mx-auto size-6 text-subtle" aria-hidden="true" />
          <p className="mt-4 font-medium">No projects match your filters.</p>
          <p className="mt-1 text-sm text-muted">
            More projects in this area are under development. Try another category or search term.
          </p>
          <Button
            variant="secondary"
            size="sm"
            className="mt-6"
            onClick={() => {
              setCategory("all");
              setQuery("");
            }}
          >
            Reset filters
          </Button>
        </div>
      )}
    </div>
  );
}
