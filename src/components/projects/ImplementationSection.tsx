import { Database, FlaskConical, LayoutTemplate, Lock, Rocket, Server, type LucideIcon } from "lucide-react";
import { BulletList, DetailSection } from "@/components/projects/DetailSection";
import type { Dictionary } from "@/i18n";
import type { ImplementationArea, Project } from "@/types";

const areas: { id: ImplementationArea; icon: LucideIcon }[] = [
  { id: "database", icon: Database },
  { id: "backend", icon: Server },
  { id: "frontend", icon: LayoutTemplate },
  { id: "security", icon: Lock },
  { id: "deployment", icon: Rocket },
  { id: "testing", icon: FlaskConical },
];

export function ImplementationSection({
  implementation,
  t,
}: {
  implementation: NonNullable<Project["implementation"]>;
  t: Dictionary["project"];
}) {
  const filled = areas.filter((a) => implementation[a.id]);

  return (
    <DetailSection id="implementation" eyebrow={t.implementation.eyebrow} title={t.implementation.title}>
      <div className="grid gap-4 md:grid-cols-2">
        {filled.map(({ id, icon: Icon }) => {
          const detail = implementation[id]!;
          return (
            <article key={id} className="rounded-xl border border-border bg-surface p-6">
              <h3 className="flex items-center gap-2.5 font-medium">
                <Icon className="size-4 text-primary" aria-hidden="true" />
                {t.implementationAreas[id]}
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
