"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";
import { applyTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";

// The <html> class (set by the inline script in the root layout) is the source of truth.
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}
const getIsDark = () => document.documentElement.classList.contains("dark");
const getServerIsDark = () => null;

interface ThemeToggleProps {
  labels: { toggleTheme: string; toLight: string; toDark: string };
  className?: string;
}

export function ThemeToggle({ labels, className }: ThemeToggleProps) {
  const isDark = useSyncExternalStore(subscribe, getIsDark, getServerIsDark);
  const mounted = isDark !== null;

  return (
    <button
      type="button"
      onClick={() => applyTheme(isDark ? "light" : "dark")}
      aria-label={mounted ? (isDark ? labels.toLight : labels.toDark) : labels.toggleTheme}
      className={cn(
        "inline-flex size-9 items-center justify-center rounded-lg border border-border text-muted transition-colors hover:border-primary/60 hover:text-foreground",
        className,
      )}
    >
      {mounted ? isDark ? <Sun className="size-4" /> : <Moon className="size-4" /> : <span className="size-4" />}
    </button>
  );
}
