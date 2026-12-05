import { GraduationCap } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { education } from "@/data/education";
import { localize, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n";

export function Education({ lang, dict }: { lang: Locale; dict: Dictionary["education"] }) {
  const items = localize(education, lang);

  return (
    <section id="education" className="py-24 sm:py-32">
      <div className="container-page">
        <SectionTitle eyebrow={dict.eyebrow} title={dict.title} />

        <ol className="grid gap-4 md:grid-cols-3">
          {items.map((item, i) => (
            <Reveal
              as="li"
              key={item.id}
              delay={i * 0.06}
              className="relative rounded-xl border border-border bg-surface p-6 transition-colors hover:border-primary/50"
            >
              <div className="flex items-center justify-between">
                <span className="flex size-9 items-center justify-center rounded-lg border border-border bg-surface-2 text-primary">
                  <GraduationCap className="size-4" aria-hidden="true" />
                </span>
                <span className="font-mono text-xs text-primary">{item.period}</span>
              </div>
              <p className="mt-6 font-mono text-xs tracking-wider text-accent uppercase">{item.shortName}</p>
              <h3 className="mt-1 font-semibold leading-snug">{item.degree}</h3>
              <p className="mt-2 text-sm text-muted">{item.institution}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
