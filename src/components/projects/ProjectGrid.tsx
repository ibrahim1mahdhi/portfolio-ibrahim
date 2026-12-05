"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { ProjectCard, type CardLabels } from "@/components/projects/ProjectCard";
import type { Locale } from "@/i18n/config";
import type { Project } from "@/types";

interface ProjectGridProps {
  projects: Project[];
  lang: Locale;
  labels: CardLabels;
  footer?: ReactNode;
}

export function ProjectGrid({ projects, lang, labels, footer }: ProjectGridProps) {
  const reduce = useReducedMotion();

  return (
    <motion.ul layout={!reduce} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <AnimatePresence mode="popLayout" initial={false}>
        {projects.map((project) => (
          <motion.li
            key={project.id}
            layout={!reduce}
            initial={reduce ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.25 }}
          >
            <ProjectCard project={project} lang={lang} labels={labels} />
          </motion.li>
        ))}
        {footer && (
          <motion.li key="footer" layout={!reduce} initial={false} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {footer}
          </motion.li>
        )}
      </AnimatePresence>
    </motion.ul>
  );
}
