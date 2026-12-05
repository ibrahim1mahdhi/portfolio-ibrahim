"use client";

import { categoryLabels, categoryOrder } from "@/data/projects";
import { cn } from "@/lib/utils";
import type { ProjectCategory } from "@/types";

export type CategoryFilter = ProjectCategory | "all";

interface ProjectFiltersProps {
  value: CategoryFilter;
  counts: Record<CategoryFilter, number>;
  onChange: (value: CategoryFilter) => void;
}

export function ProjectFilters({ value, counts, onChange }: ProjectFiltersProps) {
  const options: { id: CategoryFilter; label: string }[] = [
    { id: "all", label: "All" },
    ...categoryOrder.map((c) => ({ id: c, label: categoryLabels[c] })),
  ];

  return (
    <div role="group" aria-label="Filter by category" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
      {options.map((option) => {
        const active = value === option.id;
        return (
          <button
            key={option.id}
            type="button"
            onClick={() => onChange(option.id)}
            aria-pressed={active}
            className={cn(
              "inline-flex h-9 shrink-0 items-center gap-2 rounded-full border px-4 text-sm whitespace-nowrap transition-colors",
              active
                ? "border-primary bg-primary text-white"
                : "border-border bg-surface text-muted hover:border-primary/50 hover:text-foreground",
            )}
          >
            {option.label}
            <span
              className={cn(
                "rounded-full px-1.5 font-mono text-[11px] leading-5",
                active ? "bg-white/20 text-white" : "bg-surface-2 text-subtle",
              )}
            >
              {counts[option.id]}
            </span>
          </button>
        );
      })}
    </div>
  );
}
