"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Download, Mail, MapPin } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { TerminalPanel } from "@/components/sections/TerminalPanel";
import { activeSocials, personal } from "@/data/personal";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n";

interface HeroProps {
  lang: Locale;
  dict: Dictionary["hero"];
  cvAvailable: boolean;
}

export function Hero({ lang, dict, cvAvailable }: HeroProps) {
  const reduce = useReducedMotion();
  const fade = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const, delay },
        };

  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div
        aria-hidden="true"
        className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_40%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl"
      />

      <div className="container-page relative grid items-center gap-14 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <motion.p
            {...fade(0)}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-3 py-1 font-mono text-xs text-muted"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            {dict.badge}
          </motion.p>

          <motion.h1 {...fade(0.05)} className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            {dict.greeting} <span className="text-primary">{personal.name}</span>.
          </motion.h1>

          <motion.p {...fade(0.1)} className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/90 sm:text-xl">
            {personal.headline[lang]}
          </motion.p>

          <motion.p {...fade(0.15)} className="mt-4 max-w-xl leading-relaxed text-muted">
            {personal.description[lang]}
          </motion.p>

          <motion.div {...fade(0.2)} className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="#projects">
              {dict.viewProjects} <ArrowRight />
            </ButtonLink>
            {cvAvailable && (
              <a
                href={personal.cvPath}
                download
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-border-strong bg-surface px-5 text-sm font-medium transition-colors hover:border-primary/60 hover:text-primary [&_svg]:size-4"
              >
                <Download /> {dict.downloadCv}
              </a>
            )}
            <ButtonLink href="#contact" variant={cvAvailable ? "ghost" : "secondary"}>
              <Mail /> {dict.contactMe}
            </ButtonLink>
          </motion.div>

          <motion.div {...fade(0.25)} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted">
            <span className="inline-flex items-center gap-2">
              <MapPin className="size-4 text-subtle" /> {personal.location[lang]}
            </span>
            {activeSocials.map((social) => (
              <a
                key={social.platform}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
              >
                <SocialIcon platform={social.platform} /> {social.label}
              </a>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        >
          <TerminalPanel label={dict.terminalLabel} />
        </motion.div>
      </div>
    </section>
  );
}
