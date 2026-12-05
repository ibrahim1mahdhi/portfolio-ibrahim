import { CircleAlert, CircleCheck } from "lucide-react";
import { DetailSection } from "@/components/projects/DetailSection";
import type { Dictionary } from "@/i18n";
import type { Challenge } from "@/types";

export function ChallengesSection({ challenges, t }: { challenges: Challenge[]; t: Dictionary["project"] }) {
  return (
    <DetailSection id="challenges" eyebrow={t.challenges.eyebrow} title={t.challenges.title}>
      <ol className="space-y-4">
        {challenges.map((item) => (
          <li key={item.challenge} className="grid overflow-hidden rounded-xl border border-border md:grid-cols-2">
            <div className="bg-surface p-6">
              <p className="flex items-center gap-2 text-xs font-medium tracking-wider text-amber-600 uppercase dark:text-amber-400">
                <CircleAlert className="size-3.5" aria-hidden="true" /> {t.challenge}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{item.challenge}</p>
            </div>
            <div className="border-t border-border bg-surface-2/60 p-6 md:border-t-0 md:border-l">
              <p className="flex items-center gap-2 text-xs font-medium tracking-wider text-emerald-600 uppercase dark:text-emerald-400">
                <CircleCheck className="size-3.5" aria-hidden="true" /> {t.solutionLabel}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{item.solution}</p>
            </div>
          </li>
        ))}
      </ol>
    </DetailSection>
  );
}
