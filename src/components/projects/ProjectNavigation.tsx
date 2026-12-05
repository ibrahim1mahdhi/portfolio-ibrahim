import { ArrowLeft, ArrowRight, LayoutGrid } from "lucide-react";
import Link from "next/link";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n";
import type { Project } from "@/types";

interface ProjectNavigationProps {
  previous?: Project;
  next?: Project;
  lang: Locale;
  t: Dictionary["project"];
}

export function ProjectNavigation({ previous, next, lang, t }: ProjectNavigationProps) {
  return (
    <nav aria-label={t.navLabel} className="border-t border-border pt-12">
      <div className="grid gap-4 sm:grid-cols-[1fr_auto_1fr] sm:items-stretch">
        {previous ? (
          <Link
            href={href(lang, `/projects/${previous.slug}`)}
            className="group rounded-xl border border-border bg-surface p-5 transition-colors hover:border-primary/50"
          >
            <span className="flex items-center gap-1.5 text-xs text-subtle">
              <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" aria-hidden="true" />
              {t.previous}
            </span>
            <span className="mt-2 block font-medium">{previous.title}</span>
          </Link>
        ) : (
          <span className="hidden sm:block" />
        )}

        <Link
          href={href(lang, "/projects")}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-border px-5 py-4 text-sm font-medium text-muted transition-colors hover:border-primary/50 hover:text-foreground"
        >
          <LayoutGrid className="size-4" aria-hidden="true" /> {t.backToAll}
        </Link>

        {next ? (
          <Link
            href={href(lang, `/projects/${next.slug}`)}
            className="group rounded-xl border border-border bg-surface p-5 text-right transition-colors hover:border-primary/50"
          >
            <span className="flex items-center justify-end gap-1.5 text-xs text-subtle">
              {t.next}
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
            <span className="mt-2 block font-medium">{next.title}</span>
          </Link>
        ) : (
          <span className="hidden sm:block" />
        )}
      </div>
    </nav>
  );
}
