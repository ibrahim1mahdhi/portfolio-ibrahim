import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { experiences } from "@/data/experience";
import { localize, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n";
import { cn } from "@/lib/utils";

export function Experience({ lang, dict }: { lang: Locale; dict: Dictionary["experience"] }) {
  const items = localize(experiences, lang);

  return (
    <section id="experience" className="border-y border-border bg-surface/40 py-24 sm:py-32">
      <div className="container-page">
        <SectionTitle eyebrow={dict.eyebrow} title={dict.title} description={dict.description} />

        <ol className="relative space-y-12 border-l border-border pl-8 sm:pl-10">
          {items.map((exp, i) => (
            <Reveal as="li" key={exp.id} delay={i * 0.05} className="relative">
              <span
                aria-hidden="true"
                className={cn(
                  "absolute top-1.5 -left-[37px] size-[11px] rounded-full border-2 sm:-left-[45px]",
                  exp.current ? "border-primary bg-primary shadow-[0_0_0_4px_var(--primary-soft)]" : "border-border-strong bg-background",
                )}
              />
              <div className="grid gap-4 md:grid-cols-[200px_1fr] md:gap-10">
                <div>
                  <p className="font-mono text-sm text-primary">{exp.period}</p>
                  <p className="mt-1 text-sm text-subtle">
                    {exp.type} · {exp.location}
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold tracking-tight">
                    {exp.role} <span className="text-muted">— {exp.company}</span>
                  </h3>
                  <ul className="mt-4 space-y-2">
                    {exp.responsibilities.map((r) => (
                      <li key={r} className="flex gap-3 text-sm leading-relaxed text-muted">
                        <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-accent" />
                        {r}
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={dict.technologies}>
                    {exp.technologies.map((t) => (
                      <li key={t}>
                        <Badge>{t}</Badge>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
