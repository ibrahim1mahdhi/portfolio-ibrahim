import { existsSync } from "node:fs";
import path from "node:path";
import { personal } from "@/data/personal";

/** True only when the CV PDF is actually present in /public (checked at build time). */
export function isCvAvailable(): boolean {
  if (!personal.cvPath) return false;
  return existsSync(path.join(process.cwd(), "public", personal.cvPath));
}
