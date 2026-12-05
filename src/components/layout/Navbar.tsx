"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { personal, sectionIds } from "@/data/personal";
import { useActiveSection } from "@/hooks/useActiveSection";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n";
import { cn } from "@/lib/utils";

interface NavbarProps {
  lang: Locale;
  dict: Dictionary["nav"];
}

export function Navbar({ lang, dict }: NavbarProps) {
  const pathname = usePathname();
  const onHome = pathname === `/${lang}`;
  const onProjects = pathname.startsWith(`/${lang}/projects`);
  const active = useActiveSection(sectionIds);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // On sub-pages, section links point back to the home page anchors.
  const hrefFor = (id: string) => (onHome ? `#${id}` : `/${lang}#${id}`);
  const isItemActive = (id: string) => (onHome ? active === id : onProjects && id === "projects");

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300",
        open
          ? "border-border bg-background"
          : scrolled
            ? "border-border bg-background/85 backdrop-blur-md"
            : "border-transparent bg-transparent",
      )}
    >
      <nav aria-label={dict.main} className="container-page flex h-16 items-center justify-between gap-4">
        <Link href={hrefFor("home")} className="group flex items-center gap-2 font-mono text-sm font-semibold">
          <span className="flex size-8 items-center justify-center rounded-md border border-border-strong bg-surface text-primary transition-colors group-hover:border-primary">
            IM
          </span>
          <span className="hidden sm:inline">{personal.name}</span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {sectionIds.map((id) => {
            const isActive = isItemActive(id);
            return (
              <li key={id}>
                <Link
                  href={hrefFor(id)}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "relative rounded-md px-3 py-2 text-sm transition-colors",
                    isActive ? "text-foreground" : "text-muted hover:text-foreground",
                  )}
                >
                  {dict[id]}
                  {isActive && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute inset-x-3 -bottom-px h-px bg-primary"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <LanguageSwitcher lang={lang} label={dict.language} />
          <ThemeToggle labels={dict} />
          <button
            type="button"
            className="inline-flex size-9 items-center justify-center rounded-lg border border-border text-muted hover:text-foreground lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? dict.closeMenu : dict.openMenu}
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-border lg:hidden"
          >
            <ul className="container-page flex flex-col py-3">
              {sectionIds.map((id) => {
                const isActive = isItemActive(id);
                return (
                  <li key={id}>
                    <Link
                      href={hrefFor(id)}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "flex items-center gap-3 rounded-md px-2 py-3 text-sm",
                        isActive ? "text-foreground" : "text-muted",
                      )}
                    >
                      <span className={cn("h-px w-3", isActive ? "bg-primary" : "bg-border-strong")} />
                      {dict[id]}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
