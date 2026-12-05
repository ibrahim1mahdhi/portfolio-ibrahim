// Helpers safe to import from client components (no next/navigation server APIs).
export type { Dictionary } from "@/i18n/dictionaries/en";

/** "{count} projects" + { count: 3 } → "3 projects" */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? `{${key}}`));
}
