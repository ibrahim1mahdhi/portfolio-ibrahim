"use client";

import { usePathname } from "next/navigation";
import { LOCALE_COOKIE, locales, localeNames, type Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";

interface LanguageSwitcherProps {
  lang: Locale;
  label: string;
  className?: string;
}

/**
 * EN | FR segmented switch that keeps the current page (and section anchor) when changing language.
 * Plain <a> on purpose: each language has its own root layout, so a full page load is the right navigation.
 */
export function LanguageSwitcher({ lang, label, className }: LanguageSwitcherProps) {
  const pathname = usePathname();
  const rest = pathname.replace(/^\/(en|fr)(?=\/|$)/, "");

  return (
    <div
      role="group"
      aria-label={label}
      className={cn("inline-flex h-9 items-center rounded-lg border border-border p-0.5 text-xs font-semibold", className)}
    >
      {locales.map((locale: Locale) => {
        const active = locale === lang;
        return (
          <a
            key={locale}
            href={`/${locale}${rest}`}
            hrefLang={locale}
            lang={locale}
            aria-current={active ? "true" : undefined}
            aria-label={localeNames[locale]}
            title={localeNames[locale]}
            onClick={(e) => {
              // Remember the explicit choice for the next visit (read by src/proxy.ts)…
              document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
              // …and keep the section anchor (e.g. #contact).
              e.currentTarget.hash = window.location.hash;
            }}
            className={cn(
              "flex h-full items-center rounded-md px-2.5 uppercase transition-colors",
              active ? "bg-primary text-white" : "text-muted hover:text-foreground",
            )}
          >
            {locale}
          </a>
        );
      })}
    </div>
  );
}
