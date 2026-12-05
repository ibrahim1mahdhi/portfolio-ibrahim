import Image from "next/image";
import { categoryIcons } from "@/components/projects/icons";
import { categoryLabels } from "@/data/projects";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

interface ProjectCoverProps {
  project: Project;
  sizes: string;
  priority?: boolean;
  className?: string;
}

/** Real cover image when configured, otherwise a neutral category visual (never a fake screenshot). */
export function ProjectCover({ project, sizes, priority, className }: ProjectCoverProps) {
  const Icon = categoryIcons[project.category];

  return (
    <div className={cn("relative aspect-[16/9] overflow-hidden bg-surface-2", className)}>
      {project.coverImage ? (
        <Image
          src={project.coverImage.src}
          alt={project.coverImage.alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
      ) : (
        <div className="bg-grid absolute inset-0 flex flex-col items-center justify-center gap-3 text-subtle">
          <span className="flex size-12 items-center justify-center rounded-xl border border-border bg-surface text-primary">
            <Icon className="size-5" aria-hidden="true" />
          </span>
          <span className="font-mono text-xs">{categoryLabels[project.category]}</span>
        </div>
      )}
    </div>
  );
}
