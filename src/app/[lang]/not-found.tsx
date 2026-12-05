"use client";

import { ArrowLeft } from "lucide-react";
import { useParams } from "next/navigation";
import { ButtonLink } from "@/components/ui/Button";
import { defaultLocale, hasLocale, href } from "@/i18n/config";
import { en } from "@/i18n/dictionaries/en";
import { fr } from "@/i18n/dictionaries/fr";

// not-found pages receive no params, so the locale is read from the URL on the client.
export default function NotFound() {
  const params = useParams<{ lang?: string }>();
  const lang = params.lang && hasLocale(params.lang) ? params.lang : defaultLocale;
  const t = (lang === "fr" ? fr : en).notFound;

  return (
    <section className="relative flex min-h-[80dvh] items-center overflow-hidden pt-16">
      <title>{`${t.title} · Ibrahim Mahdhi`}</title>
      <div
        aria-hidden="true"
        className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_30%,transparent_100%)]"
      />
      <div className="container-page relative text-center">
        <p className="font-mono text-sm text-primary">
          <span className="text-accent">❯</span> GET {"<"}path{">"} → 404
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">{t.title}</h1>
        <p className="mx-auto mt-4 max-w-md text-muted">{t.text}</p>
        <ButtonLink href={href(lang)} className="mt-8">
          <ArrowLeft /> {t.back}
        </ButtonLink>
      </div>
    </section>
  );
}
