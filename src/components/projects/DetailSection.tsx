import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface DetailSectionProps {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
  className?: string;
}

/** Consistent heading + spacing for every block of a project detail page. */
export function DetailSection({ id, eyebrow, title, children, className }: DetailSectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn("scroll-mt-24 border-t border-border py-16", className)}>
      <p className="mb-2 font-mono text-xs font-medium tracking-widest text-primary uppercase">
        <span className="text-accent">{"//"}</span> {eyebrow}
      </p>
      <h2 id={`${id}-title`} className="mb-8 text-2xl font-semibold tracking-tight sm:text-3xl">
        {title}
      </h2>
      {children}
    </section>
  );
}

export function BulletList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn("space-y-2.5", className)}>
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted">
          <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-accent" />
          {item}
        </li>
      ))}
    </ul>
  );
}
