import { Network } from "lucide-react";
import { DetailSection } from "@/components/projects/DetailSection";
import { ZoomableImage } from "@/components/projects/ZoomableImage";
import type { Dictionary } from "@/i18n";
import type { ProjectArchitecture } from "@/types";

interface ArchitectureSectionProps {
  architecture: ProjectArchitecture;
  t: Dictionary["project"];
  lightbox: Dictionary["lightbox"];
}

export function ArchitectureSection({ architecture, t, lightbox }: ArchitectureSectionProps) {
  return (
    <DetailSection id="architecture" eyebrow={t.architecture.eyebrow} title={t.architecture.title}>
      <p className="mb-8 max-w-3xl leading-relaxed text-muted">{architecture.overview}</p>

      {architecture.diagram ? (
        <ZoomableImage image={architecture.diagram} zoomLabel={t.zoom} lightboxLabels={lightbox} />
      ) : (
        <div className="bg-grid flex flex-col items-center rounded-xl border border-dashed border-border-strong px-6 py-16 text-center">
          <Network className="size-6 text-subtle" aria-hidden="true" />
          <p className="mt-4 font-medium">{t.diagramSoon}</p>
        </div>
      )}

      {(architecture.components.length > 0 || architecture.dataFlow.length > 0) && (
        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          {architecture.components.length > 0 && (
            <div>
              <h3 className="font-medium">{t.components}</h3>
              <dl className="mt-4 divide-y divide-border rounded-xl border border-border bg-surface">
                {architecture.components.map((c) => (
                  <div key={c.name} className="p-4">
                    <dt className="text-sm font-medium">{c.name}</dt>
                    <dd className="mt-1 text-sm leading-relaxed text-muted">{c.description}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
          {architecture.dataFlow.length > 0 && (
            <div>
              <h3 className="font-medium">{t.communication}</h3>
              <ol className="mt-4 space-y-4">
                {architecture.dataFlow.map((step, i) => (
                  <li key={step} className="flex gap-4 text-sm leading-relaxed text-muted">
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full border border-border-strong bg-surface font-mono text-xs text-primary">
                      {i + 1}
                    </span>
                    <span className="pt-0.5">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      )}
    </DetailSection>
  );
}
