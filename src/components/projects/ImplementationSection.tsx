import { Database, FlaskConical, LayoutTemplate, Lock, Rocket, Server, type LucideIcon } from "lucide-react";
import { BulletList, DetailSection } from "@/components/projects/DetailSection";
import type { ImplementationArea, Project } from "@/types";

const areas: { id: ImplementationArea; label: string; icon: LucideIcon }[] = [
  { id: "database", label: "Database Design", icon: Database },
  { id: "backend", label: "Backend Implementation", icon: Server },
  { id: "frontend", label: "Frontend Implementation", icon: LayoutTemplate },
  { id: "security", label: "Security", icon: Lock },
  { id: "deployment", label: "Deployment", icon: Rocket },
  { id: "testing", label: "Testing", icon: FlaskConical },
];

export function ImplementationSection({ implementation }: { implementation: NonNullable<Project["implementation"]> }) {
  const filled = areas.filter((a) => implementation[a.id]);

  return (
    <DetailSection id="implementation" eyebrow="Implementation" title="Technical implementation">
      <div className="grid gap-4 md:grid-cols-2">
        {filled.map(({ id, label, icon: Icon }) => {
          const detail = implementation[id]!;
          return (
            <article key={id} className="rounded-xl border border-border bg-surface p-6">
              <h3 className="flex items-center gap-2.5 font-medium">
                <Icon className="size-4 text-primary" aria-hidden="true" />
                {label}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-foreground/85">{detail.summary}</p>
              {detail.points && detail.points.length > 0 && <BulletList items={detail.points} className="mt-4" />}
            </article>
          );
        })}
      </div>
    </DetailSection>
  );
}
