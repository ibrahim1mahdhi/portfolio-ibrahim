import { Boxes, Cloud, Database, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Rich } from "@/components/ui/Rich";
import { SectionTitle } from "@/components/ui/SectionTitle";
import type { Dictionary } from "@/i18n";

const pillarIcons = [Boxes, Database, Cloud, ShieldCheck];

export function About({ dict }: { dict: Dictionary["about"] }) {
  return (
    <section id="about" className="py-24 sm:py-32">
      <div className="container-page">
        <SectionTitle eyebrow={dict.eyebrow} title={dict.title} />

        <div className="grid gap-14 lg:grid-cols-[1.1fr_1fr]">
          <Reveal className="space-y-5 text-base leading-relaxed text-muted">
            {dict.paragraphs.map((paragraph) => (
              <p key={paragraph}>
                <Rich text={paragraph} />
              </p>
            ))}
          </Reveal>

          <ul className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
            {dict.pillars.map((pillar, i) => {
              const Icon = pillarIcons[i];
              return (
                <Reveal as="li" key={pillar.title} delay={i * 0.06} className="bg-surface p-6">
                  <Icon className="size-5 text-primary" aria-hidden="true" />
                  <h3 className="mt-4 font-medium">{pillar.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{pillar.text}</p>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
