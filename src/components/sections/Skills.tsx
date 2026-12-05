import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { skillCategories } from "@/data/skills";

export function Skills() {
  return (
    <section id="skills" className="py-24 sm:py-32">
      <div className="container-page">
        <SectionTitle
          eyebrow="Skills"
          title="Technical toolkit"
          description="Languages, frameworks and tools I work with, grouped by domain."
        />

        <div className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
          {skillCategories.map((category, i) => (
            <Reveal key={category.id} delay={(i % 2) * 0.05} className="group bg-surface p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="flex size-9 items-center justify-center rounded-lg border border-border bg-surface-2 text-primary transition-colors group-hover:border-primary/50">
                  <category.icon className="size-4" aria-hidden="true" />
                </span>
                <h3 className="font-medium">{category.title}</h3>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-md border border-border bg-background px-2.5 py-1 text-sm text-muted transition-colors hover:border-primary/50 hover:text-foreground"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
