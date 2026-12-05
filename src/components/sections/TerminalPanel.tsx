"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

interface Line {
  prompt?: boolean;
  content: ReactNode;
}

const k = (s: string) => <span className="text-[#7aa2f7]">{s}</span>;
const v = (s: string) => <span className="text-[#9ece6a]">{s}</span>;
const c = (s: string) => <span className="text-[#565f89]">{s}</span>;

const lines: Line[] = [
  { prompt: true, content: "whoami" },
  { content: v("ibrahim-mahdhi · software engineer") },
  { prompt: true, content: "cat profile.yml" },
  { content: <>{k("role")}: {v("Odoo Developer @ SOFTIFI")}</> },
  { content: <>{k("focus")}: [{v("ERP")}, {v("backend")}, {v("devops")}]</> },
  { content: <>{k("stack")}:</> },
  { content: <>  - {v("python")} {c("# odoo orm, fastapi")}</> },
  { content: <>  - {v("postgresql")}</> },
  { content: <>  - {v("owl / qweb / xml")}</> },
  { content: <>  - {v("node.js · typescript")}</> },
  { content: <>{k("learning")}: [{v("docker")}, {v("ci/cd")}, {v("security")}, {v("data")}]</> },
  { prompt: true, content: "git status" },
  { content: <span className="text-[#e0af68]">On branch main — new projects in progress</span> },
];

export function TerminalPanel() {
  const reduce = useReducedMotion();

  return (
    <div className="relative">
      <div aria-hidden="true" className="absolute -inset-px rounded-2xl bg-gradient-to-b from-primary/40 via-border to-transparent" />
      <div
        role="img"
        aria-label="Terminal window showing Ibrahim's profile: Odoo developer at SOFTIFI, focused on ERP, backend and DevOps."
        className="relative overflow-hidden rounded-2xl bg-[#0a0f1c] shadow-2xl shadow-black/30"
      >
        <div className="flex items-center gap-2 border-b border-white/5 px-4 py-3">
          <span className="size-3 rounded-full bg-[#ff5f57]" />
          <span className="size-3 rounded-full bg-[#febc2e]" />
          <span className="size-3 rounded-full bg-[#28c840]" />
          <span className="ml-3 font-mono text-xs text-[#565f89]">~/ibrahim — zsh</span>
        </div>
        <div className="overflow-x-auto p-5 font-mono text-[13px] leading-6 text-[#c0caf5] sm:text-sm">
          {lines.map((line, i) => (
            <motion.div
              key={i}
              className="whitespace-pre"
              initial={reduce ? false : { opacity: 0, x: -4 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.45 + i * 0.09, duration: 0.25 }}
            >
              {line.prompt && <span className="text-[#22d3ee]">❯ </span>}
              {line.content}
            </motion.div>
          ))}
          <motion.span
            aria-hidden="true"
            className="mt-1 inline-block h-4 w-2 translate-y-0.5 bg-[#3b82f6]"
            animate={reduce ? undefined : { opacity: [1, 0, 1] }}
            transition={{ duration: 1.1, repeat: Infinity, ease: "linear" }}
          />
        </div>
      </div>
    </div>
  );
}
