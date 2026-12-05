import { cn } from "@/lib/utils";
import type { ProjectStatus } from "@/types";

const styles: Record<ProjectStatus, string> = {
  published: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  "in-progress": "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300",
  planned: "border-border-strong bg-surface-2 text-muted",
};

const dots: Record<ProjectStatus, string> = {
  published: "bg-emerald-500",
  "in-progress": "bg-amber-500",
  planned: "bg-subtle",
};

interface StatusBadgeProps {
  status: ProjectStatus;
  label: string;
  className?: string;
}

export function StatusBadge({ status, label, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap",
        styles[status],
        className,
      )}
    >
      <span aria-hidden="true" className={cn("size-1.5 rounded-full", dots[status])} />
      {label}
    </span>
  );
}
