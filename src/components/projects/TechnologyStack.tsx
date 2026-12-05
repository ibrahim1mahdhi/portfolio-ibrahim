import { Blocks, Code2, Container, Database, Server, Wrench, type LucideIcon } from "lucide-react";
import { DetailSection } from "@/components/projects/DetailSection";
import type { Project, TechnologyGroup } from "@/types";

const groups: { id: TechnologyGroup; label: string; icon: LucideIcon }[] = [
  { id: "languages", label: "Programming Languages", icon: Code2 },
  { id: "frameworks", label: "Frameworks & Libraries", icon: Blocks },
  { id: "databases", label: "Databases", icon: Database },
  { id: "devops", label: "DevOps Tools", icon: Container },
  { id: "infrastructure", label: "Infrastructure", icon: Server },
  { id: "other", label: "Other Tools", icon: Wrench },
];

export function TechnologyStack({ technologies }: { technologies: Project["technologies"] }) {
  const filled = groups.filter((g) => technologies[g.id]?.length);

  return (
    <DetailSection id="technologies" eyebrow="Stack" title="Technologies & tools">
      <div className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
        {filled.map(({ id, label, icon: Icon }) => (
          <div key={id} className="bg-surface p-6">
            <h3 className="flex items-center gap-2.5 text-sm font-medium">
              <Icon className="size-4 text-primary" aria-hidden="true" />
              {label}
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
