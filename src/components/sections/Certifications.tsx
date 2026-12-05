import { BadgeCheck, ExternalLink } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { certifications } from "@/data/certifications";
import type { Dictionary } from "@/i18n";

export function Certifications({ dict }: { dict: Dictionary["certifications"] }) {
  return (
    <section id="certifications" className="pb-24 sm:pb-32">
      <div className="container-page">
        <SectionTitle eyebrow={dict.eyebrow} title={dict.title} className="mb-8" />

        <ul className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, i) => (
            <Reveal as="li" key={cert.id} delay={(i % 3) * 0.05} className="flex items-start gap-4 bg-surface p-5">
              <BadgeCheck className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
              <div className="min-w-0">
                <h3 className="text-sm font-medium leading-snug">{cert.name}</h3>
                <p className="mt-1 text-xs text-subtle">{cert.issuer}</p>
                {cert.verificationUrl && (
                  <a
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-xs text-primary hover:text-primary-hover"
                  >
                    {dict.verify} <ExternalLink className="size-3" />
                  </a>
                )}
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
