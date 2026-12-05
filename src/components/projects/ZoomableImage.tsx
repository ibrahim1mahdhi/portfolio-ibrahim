"use client";

import { ZoomIn } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { ImageLightbox } from "@/components/projects/ImageLightbox";
import type { ProjectImage } from "@/types";

/** Inline image that opens full-screen in the lightbox. */
export function ZoomableImage({ image }: { image: ProjectImage }) {
  const [index, setIndex] = useState<number | null>(null);

  return (
    <figure>
      <button
        type="button"
        onClick={() => setIndex(0)}
        aria-label={`Zoom: ${image.alt}`}
        className="group relative block w-full overflow-hidden rounded-xl border border-border bg-[#070b14]"
      >
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes="(min-width: 1152px) 1088px, 100vw"
          unoptimized={image.src.endsWith(".svg")}
          className="h-auto w-full"
        />
        <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-md bg-black/70 px-2.5 py-1.5 text-xs text-white opacity-80 transition-opacity group-hover:opacity-100">
          <ZoomIn className="size-3.5" aria-hidden="true" /> Zoom
        </span>
      </button>
      {image.caption && <figcaption className="mt-3 text-center text-sm text-muted">{image.caption}</figcaption>}
      <ImageLightbox images={[image]} index={index} onIndexChange={setIndex} />
    </figure>
  );
}
