import { cn } from "@/lib/utils";

/** Small label above section titles: a short accent line followed by uppercase text. */
export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("flex items-center gap-3 text-xs font-semibold tracking-[0.18em] text-primary uppercase", className)}>
      <span aria-hidden="true" className="h-px w-8 bg-gradient-to-r from-primary to-accent" />
      {children}
    </p>
  );
}
