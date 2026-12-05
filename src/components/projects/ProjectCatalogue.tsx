"use client";

import { Hammer, SearchX } from "lucide-react";
import { useMemo, useState } from "react";
import { ProjectCard, type CardLabels } from "@/components/projects/ProjectCard";
import { ProjectFilters, type CategoryFilter } from "@/components/projects/ProjectFilters";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { ProjectSearch } from "@/components/projects/ProjectSearch";
import { Button } from "@/components/ui/Button";
import { categoryOrder } from "@/data/projects";
import type { Locale } from "@/i18n/config";
import { fill, type Dictionary } from "@/i18n/client";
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

interface ProjectCatalogueProps {
  projects: Project[];
  lang: Locale;
  dict: Dictionary["catalogue"];
  cardLabels: CardLabels;
}

/** Client-side search + category filter over the (already published-only) project list. */
export function ProjectCatalogue({ projects, lang, dict, cardLabels }: ProjectCatalogueProps) {
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [query, setQuery] = useState("");
  const unfiltered = category === "all" && !query.trim();

  const searched = useMemo(() => projects.filter((p) => matches(p, query.trim())), [projects, query]);
  const visible = category === "all" ? searched : searched.filter((p) => p.category === category);

  const counts = useMemo(() => {
    const base = { all: searched.length } as Record<CategoryFilter, number>;
    for (const c of categoryOrder) base[c] = searched.filter((p) => p.category === c).length;
    return base;
  }, [searched]);

  // Unfiltered view: the first featured project gets the large horizontal card.
  const highlight = unfiltered ? visible.find((p) => p.featured) : undefined;
  const rest = highlight ? visible.filter((p) => p !== highlight) : visible;

  // Shown as a grid tile next to other cards, or as a full-width banner when it would be alone.
  const moreTile = (banner: boolean) => (
    <div
      className={
        banner
          ? "flex flex-col items-center gap-4 rounded-2xl border border-dashed border-border-strong bg-surface/50 px-6 py-6 text-center sm:flex-row sm:text-left"
          : "flex h-full min-h-72 flex-col items-center justify-center rounded-2xl border border-dashed border-border-strong bg-surface/50 px-6 py-12 text-center"
      }
    >
      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-border bg-surface text-primary">
        <Hammer className="size-5" aria-hidden="true" />
      </span>
      <div className={banner ? "" : "mt-4"}>
        <p className="font-medium">{dict.moreTitle}</p>
        <p className="mt-1 text-sm text-muted">{dict.moreText}</p>
      </div>
    </div>
  );

  if (projects.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-border-strong bg-surface px-6 py-16 text-center">
        <span className="mx-auto flex size-12 items-center justify-center rounded-xl border border-border bg-surface-2 text-primary">
          <Hammer className="size-5" aria-hidden="true" />
        </span>
        <h2 className="mt-6 text-xl font-semibold tracking-tight">{dict.emptyTitle}</h2>
        <p className="mx-auto mt-3 max-w-md text-muted">{dict.emptyText}</p>
      </div>
    );
  }

  return (
    <div>
      <div className="sticky top-16 z-30 -mx-2 mb-10 rounded-2xl border border-border bg-surface/85 p-2 shadow-lg shadow-black/5 backdrop-blur-md">
        <div className="flex flex-col gap-2 xl:flex-row xl:items-center xl:justify-between">
          <ProjectFilters
            value={category}
            counts={counts}
            onChange={setCategory}
            labels={{ all: dict.all, filterLabel: dict.filterLabel, categories: cardLabels.categories }}
          />
          <ProjectSearch value={query} onChange={setQuery} labels={dict} />
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {fill(dict.shown, { count: visible.length })}
      </p>

      {visible.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border-strong bg-surface px-6 py-14 text-center">
          <SearchX className="mx-auto size-6 text-subtle" aria-hidden="true" />
          <p className="mt-4 font-medium">{dict.noMatchTitle}</p>
          <p className="mx-auto mt-1 max-w-md text-sm text-muted">{dict.noMatchText}</p>
          <Button
            variant="secondary"
            size="sm"
            className="mt-6"
            onClick={() => {
              setCategory("all");
              setQuery("");
            }}
          >
            {dict.reset}
          </Button>
        </div>
      ) : (
        <div className="space-y-6">
          {highlight && <ProjectCard project={highlight} lang={lang} labels={cardLabels} variant="featured" />}
          {rest.length > 0 && (
            <ProjectGrid projects={rest} lang={lang} labels={cardLabels} footer={unfiltered ? moreTile(false) : undefined} />
          )}
          {rest.length === 0 && unfiltered && moreTile(true)}
        </div>
      )}
    </div>
  );
}
