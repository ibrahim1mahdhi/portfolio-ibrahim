import { ArrowUpRight, Download, FileText } from "lucide-react";
import { DetailSection } from "@/components/projects/DetailSection";
import type { Dictionary } from "@/i18n";
import type { DocumentationLink } from "@/types";

const isExternal = (url: string) => /^https?:\/\//.test(url);

export function DocumentationSection({ documents, t }: { documents: DocumentationLink[]; t: Dictionary["project"] }) {
  return (
    <DetailSection id="documentation" eyebrow={t.documentation.eyebrow} title={t.documentation.title}>
      <ul className="grid gap-4 sm:grid-cols-2">
        {documents.map((doc) => {
          const external = isExternal(doc.url);
          return (
            <li key={doc.url}>
              <a
                href={doc.url}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : { download: true })}
                className="group flex h-full items-start gap-4 rounded-xl border border-border bg-surface p-5 transition-colors hover:border-primary/50"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-2 text-primary">
                  <FileText className="size-4" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="font-mono text-[11px] tracking-wider text-accent uppercase">{t.docTypes[doc.type]}</span>
                  <span className="mt-1 flex items-center gap-1.5 font-medium">
                    {doc.title}
                    {external ? (
                      <ArrowUpRight className="size-4 text-subtle transition-colors group-hover:text-primary" aria-hidden="true" />
                    ) : (
                      <Download className="size-4 text-subtle transition-colors group-hover:text-primary" aria-hidden="true" />
                    )}
                  </span>
                  {doc.description && <span className="mt-1 block text-sm text-muted">{doc.description}</span>}
                </span>
                {external && <span className="sr-only">{t.opensNewTab}</span>}
              </a>
            </li>
          );
        })}
      </ul>
    </DetailSection>
  );
}
