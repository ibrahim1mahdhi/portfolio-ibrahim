import { DetailSection } from "@/components/projects/DetailSection";
import { featureIcons } from "@/components/projects/icons";
import type { ProjectFeature } from "@/types";
import type { Dictionary } from "@/i18n";

export function ProjectFeatures({ features, t }: { features: ProjectFeature[]; t: Dictionary["project"] }) {
  return (
    <DetailSection id="features" eyebrow={t.features.eyebrow} title={t.features.title}>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature) => {
          const Icon = featureIcons[feature.icon];
          return (
            <li
              key={feature.title}
              className="group rounded-xl border border-border bg-surface p-5 transition-colors hover:border-primary/50"
            >
              <span className="flex size-10 items-center justify-center rounded-lg border border-border bg-surface-2 text-primary transition-colors group-hover:border-primary/50">
                <Icon className="size-4" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-medium">{feature.title}</h3>
              {feature.description && (
                <p className="mt-2 text-sm leading-relaxed text-muted">{feature.description}</p>
              )}
            </li>
          );
        })}
      </ul>
    </DetailSection>
  );
}
