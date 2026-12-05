export const locales = ["en", "fr"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

/** Cookie remembering the visitor's explicit language choice (read by src/proxy.ts). */
export const LOCALE_COOKIE = "NEXT_LOCALE";

export const localeNames: Record<Locale, string> = { en: "English", fr: "Français" };
export const ogLocales: Record<Locale, string> = { en: "en_US", fr: "fr_FR" };
export const dateLocales: Record<Locale, string> = { en: "en-US", fr: "fr-FR" };

export function hasLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Text written once per language. */
export type Localized<T = string> = { en: T; fr: T };

/** Replaces every Localized<T> inside T with T (recursively). */
export type Resolve<T> =
  T extends Localized<infer U>
    ? Resolve<U>
    : T extends (infer E)[]
      ? Resolve<E>[]
      : T extends (...args: never[]) => unknown
        ? T
        : T extends { $$typeof: symbol } // React components (e.g. Lucide icons) are kept as-is
          ? T
          : T extends object
            ? { [K in keyof T]: Resolve<T[K]> }
            : T;

function isLocalized(value: object): value is Localized<unknown> {
  const keys = Object.keys(value);
  return keys.length === 2 && "en" in value && "fr" in value;
}

/** Picks the given language in every { en, fr } pair of a data structure. */
export function localize<T>(value: T, lang: Locale): Resolve<T> {
  if (Array.isArray(value)) return value.map((v) => localize(v, lang)) as Resolve<T>;
  if (value && typeof value === "object" && Object.getPrototypeOf(value) === Object.prototype && !("$$typeof" in value)) {
    if (isLocalized(value)) return localize(value[lang], lang) as Resolve<T>;
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, localize(v, lang)])) as Resolve<T>;
  }
  return value as Resolve<T>;
}

/** Prefixes an internal path with the locale: href("fr", "/projects") → "/fr/projects". */
export function href(lang: Locale, path = ""): string {
  if (!path || path === "/") return `/${lang}`;
  if (path.startsWith("#")) return `/${lang}${path}`;
  return `/${lang}${path.startsWith("/") ? path : `/${path}`}`;
}

/** hreflang alternates for a path (without locale), used in page metadata. */
export function alternates(lang: Locale, path = "") {
  return {
    canonical: href(lang, path),
    languages: { ...Object.fromEntries(locales.map((l) => [l, href(l, path)])), "x-default": href(defaultLocale, path) },
  };
}
