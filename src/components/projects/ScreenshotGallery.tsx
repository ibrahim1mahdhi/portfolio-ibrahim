"use client";

import { ImageOff, Maximize2 } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { ImageLightbox, type LightboxLabels } from "@/components/projects/ImageLightbox";
import type { ProjectImage } from "@/types";

interface ScreenshotGalleryProps {
  screenshots: ProjectImage[];
  labels: {
    soonTitle: string;
    soonText: string;
    open: string;
    categories: Partial<Record<string, string>>;
    lightbox: LightboxLabels;
  };
}

export function ScreenshotGallery({ screenshots, labels }: ScreenshotGalleryProps) {
  const [index, setIndex] = useState<number | null>(null);

  if (screenshots.length === 0) {
    return (
      <div className="flex flex-col items-center rounded-xl border border-dashed border-border-strong bg-surface px-6 py-14 text-center">
        <ImageOff className="size-6 text-subtle" aria-hidden="true" />
        <p className="mt-4 font-medium">{labels.soonTitle}</p>
        <p className="mt-1 text-sm text-muted">{labels.soonText}</p>
      </div>
    );
  }

  return (
    <>
      <ul className="grid gap-5 sm:grid-cols-2">
        {screenshots.map((shot, i) => (
          <li key={shot.src} className={i === 0 && screenshots.length % 2 === 1 ? "sm:col-span-2" : undefined}>
            <figure className="group overflow-hidden rounded-xl border border-border bg-surface">
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`${labels.open}: ${shot.caption ?? shot.alt}`}
                className="relative block aspect-[16/9] w-full overflow-hidden bg-surface-2"
              >
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  fill
                  sizes={i === 0 && screenshots.length % 2 === 1 ? "(min-width: 1152px) 1088px, 100vw" : "(min-width: 640px) 50vw, 100vw"}
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-background/0 opacity-0 transition-all group-hover:bg-background/30 group-hover:opacity-100">
                  <span className="flex size-11 items-center justify-center rounded-full bg-background/90 text-foreground shadow-lg">
                    <Maximize2 className="size-4" aria-hidden="true" />
                  </span>
                </span>
              </button>
              {(shot.caption || shot.category) && (
                <figcaption className="border-t border-border px-4 py-3">
                  {shot.category && (
                    <span className="font-mono text-[11px] tracking-wider text-accent uppercase">{labels.categories[shot.category] ?? shot.category}</span>
                  )}
                  {shot.caption && <p className="mt-1 text-sm leading-relaxed text-muted">{shot.caption}</p>}
                </figcaption>
              )}
            </figure>
          </li>
        ))}
      </ul>
      <ImageLightbox
        images={screenshots}
        labels={labels.lightbox}
        categoryLabels={labels.categories}
        index={index}
        onIndexChange={setIndex}
      />
    </>
  );
}
