import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

interface SectionTitleProps {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionTitle({ eyebrow, title, description, className }: SectionTitleProps) {
  return (
    <Reveal className={cn("mb-12 max-w-2xl", className)}>
      <p className="mb-3 font-mono text-xs font-medium tracking-widest text-primary uppercase">
        <span className="text-accent">{"//"}</span> {eyebrow}
      </p>
      <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{title}</h2>
      {description && <p className="mt-4 text-base leading-relaxed text-muted">{description}</p>}
    </Reveal>
  );
}
