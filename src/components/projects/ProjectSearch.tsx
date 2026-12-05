"use client";

import { Search, X } from "lucide-react";

interface ProjectSearchProps {
  value: string;
  onChange: (value: string) => void;
  labels: { searchPlaceholder: string; searchLabel: string; clearSearch: string };
}

export function ProjectSearch({ value, onChange, labels }: ProjectSearchProps) {
  return (
    <div className="relative w-full shrink-0 xl:w-72">
      <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-subtle" aria-hidden="true" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={labels.searchPlaceholder}
        aria-label={labels.searchLabel}
        className="block h-10 w-full rounded-lg border border-border bg-background pr-9 pl-10 text-sm text-foreground placeholder:text-subtle transition-colors hover:border-border-strong focus:ring-2 focus:ring-ring focus:outline-none [&::-webkit-search-cancel-button]:hidden"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label={labels.clearSearch}
          className="absolute top-1/2 right-2 flex size-6 -translate-y-1/2 items-center justify-center rounded text-subtle hover:text-foreground"
        >
          <X className="size-3.5" />
        </button>
      )}
    </div>
  );
}
