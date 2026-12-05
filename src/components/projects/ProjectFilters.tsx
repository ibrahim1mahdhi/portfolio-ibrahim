"use client";

import { categoryIcons } from "@/components/projects/icons";
import { categoryOrder } from "@/data/projects";
import type { Dictionary } from "@/i18n/client";
import { cn } from "@/lib/utils";
import type { ProjectCategory } from "@/types";

export type CategoryFilter = ProjectCategory | "all";

interface ProjectFiltersProps {
  value: CategoryFilter;
  counts: Record<CategoryFilter, number>;
  onChange: (value: CategoryFilter) => void;
  labels: { all: string; filterLabel: string; categories: Dictionary["categories"] };
}

export function ProjectFilters({ value, counts, onChange, labels }: ProjectFiltersProps) {
  const options: { id: CategoryFilter; label: string }[] = [
    { id: "all", label: labels.all },
    ...categoryOrder.map((c) => ({ id: c, label: labels.categories[c] })),
  ];

  return (
    <div
      role="group"
      aria-label={labels.filterLabel}
      className="-mx-1 flex min-w-0 gap-1.5 overflow-x-auto px-1 py-0.5 [scrollbar-width:none]"
    >
      {options.map((option) => {
        const active = value === option.id;
        const Icon = option.id === "all" ? null : categoryIcons[option.id];
        return (
          <button
            key={option.id}
            type="button"
            onClick={() => onChange(option.id)}
            aria-pressed={active}
            className={cn(
              "inline-flex h-9 shrink-0 items-center gap-2 rounded-lg px-3 text-sm whitespace-nowrap transition-colors",
              active
                ? "bg-primary text-white shadow-md shadow-primary/25"
                : "text-muted hover:bg-surface-2 hover:text-foreground",
            )}
          >
            {Icon && <Icon className="size-3.5" aria-hidden="true" />}
            {option.label}
            <span
              className={cn(
                "min-w-5 rounded-md px-1 text-center font-mono text-[11px] leading-5",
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
