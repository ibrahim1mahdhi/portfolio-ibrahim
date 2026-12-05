import { BookOpen, ChartNoAxesCombined, Sparkles, type LucideIcon } from "lucide-react";
import { BulletList, DetailSection } from "@/components/projects/DetailSection";
import type { Project } from "@/types";

export function ResultsSection({ project }: { project: Project }) {
  const blocks: { title: string; icon: LucideIcon; items?: string[] }[] = [
    { title: "Outcomes & technical results", icon: ChartNoAxesCombined, items: project.results },
    { title: "Lessons learned", icon: BookOpen, items: project.lessonsLearned },
    { title: "Future improvements", icon: Sparkles, items: project.futureImprovements },
  ];
  const filled = blocks.filter((b) => b.items && b.items.length > 0);

  return (
    <DetailSection id="results" eyebrow="Results" title="Results & lessons learned">
      <div className="grid gap-4 lg:grid-cols-3">
        {filled.map(({ title, icon: Icon, items }) => (
          <div key={title} className="rounded-xl border border-border bg-surface p-6">
            <h3 className="flex items-center gap-2.5 font-medium">
              <Icon className="size-4 text-primary" aria-hidden="true" />
              {title}
            </h3>
            <BulletList items={items!} className="mt-4" />
          </div>
        ))}
      </div>
    </DetailSection>
  );
}

export function hasResults(project: Project) {
  return Boolean(project.results?.length || project.lessonsLearned?.length || project.futureImprovements?.length);
}
