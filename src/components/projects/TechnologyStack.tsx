import { Blocks, Code2, Container, Database, Server, Wrench, type LucideIcon } from "lucide-react";
import { DetailSection } from "@/components/projects/DetailSection";
import type { Dictionary } from "@/i18n";
import type { Project, TechnologyGroup } from "@/types";

const groups: { id: TechnologyGroup; icon: LucideIcon }[] = [
  { id: "languages", icon: Code2 },
  { id: "frameworks", icon: Blocks },
  { id: "databases", icon: Database },
  { id: "devops", icon: Container },
  { id: "infrastructure", icon: Server },
  { id: "other", icon: Wrench },
];

export function TechnologyStack({ technologies, t }: { technologies: Project["technologies"]; t: Dictionary["project"] }) {
  const filled = groups.filter((g) => technologies[g.id]?.length);

  return (
    <DetailSection id="technologies" eyebrow={t.technologies.eyebrow} title={t.technologies.title}>
      <div className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
        {filled.map(({ id, icon: Icon }) => (
          <div key={id} className="bg-surface p-6">
            <h3 className="flex items-center gap-2.5 text-sm font-medium">
              <Icon className="size-4 text-primary" aria-hidden="true" />
              {t.techGroups[id]}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {technologies[id]!.map((tech) => (
                <li
                  key={tech}
                  className="rounded-md border border-border bg-background px-2.5 py-1 text-sm text-muted"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </DetailSection>
  );
}
