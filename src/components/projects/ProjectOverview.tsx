import { Lightbulb, Target, TrendingUp, TriangleAlert, Users } from "lucide-react";
import type { ReactNode } from "react";
import { BulletList, DetailSection } from "@/components/projects/DetailSection";
import type { Dictionary } from "@/i18n";
import type { Project } from "@/types";

function Block({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <div className="rounded-xl border border-border bg-surface p-6">
      <h3 className="flex items-center gap-2.5 font-medium">
        <span className="text-primary [&_svg]:size-4">{icon}</span>
        {title}
      </h3>
      <div className="mt-3">{children}</div>
    </div>
  );
}

export function ProjectOverview({ project, t }: { project: Project; t: Dictionary["project"] }) {
  const { problemStatement, solution, objectives, targetUsers, businessValue } = project;

  return (
    <DetailSection id="overview" eyebrow={t.overview.eyebrow} title={t.overview.title}>
      <p className="max-w-3xl text-base leading-relaxed text-muted sm:text-lg">{project.fullDescription}</p>

      {(problemStatement || solution) && (
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {problemStatement && (
            <Block icon={<TriangleAlert />} title={t.problem}>
              <p className="text-sm leading-relaxed text-muted">{problemStatement}</p>
            </Block>
          )}
          {solution && (
            <Block icon={<Lightbulb />} title={t.solution}>
              <p className="text-sm leading-relaxed text-muted">{solution}</p>
            </Block>
          )}
        </div>
      )}

      {(objectives?.length || targetUsers?.length || businessValue?.length) && (
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {objectives && objectives.length > 0 && (
            <Block icon={<Target />} title={t.objectives}>
              <BulletList items={objectives} />
            </Block>
          )}
          {targetUsers && targetUsers.length > 0 && (
            <Block icon={<Users />} title={t.targetUsers}>
              <BulletList items={targetUsers} />
            </Block>
          )}
          {businessValue && businessValue.length > 0 && (
            <Block icon={<TrendingUp />} title={t.businessValue}>
              <BulletList items={businessValue} />
            </Block>
          )}
        </div>
      )}
    </DetailSection>
  );
}
