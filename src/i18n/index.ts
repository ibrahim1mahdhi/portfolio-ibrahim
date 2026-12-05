import { notFound } from "next/navigation";
import { dateLocales, hasLocale, type Locale } from "@/i18n/config";
import { en, type Dictionary } from "@/i18n/dictionaries/en";
import { fr } from "@/i18n/dictionaries/fr";

export type { Dictionary };

const dictionaries: Record<Locale, Dictionary> = { en, fr };

export function getDictionary(lang: Locale): Dictionary {
  return dictionaries[lang];
}

/** Narrows the [lang] route param, rendering the 404 page for anything else. */
export function assertLocale(value: string): Locale {
  if (!hasLocale(value)) notFound();
  return value;
}

export { fill } from "@/i18n/client";

/** "2026-12" → "Dec 2026" / "déc. 2026" */
export function formatMonth(value: string | undefined, lang: Locale): string | undefined {
  if (!value) return undefined;
  const [year, month] = value.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1)).toLocaleDateString(dateLocales[lang], {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
