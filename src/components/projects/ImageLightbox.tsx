"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { createPortal } from "react-dom";
import type { ProjectImage } from "@/types";

export interface LightboxLabels {
  close: string;
  previous: string;
  next: string;
}

interface ImageLightboxProps {
  images: ProjectImage[];
  labels: LightboxLabels;
  /** Display names of screenshot categories (translated). */
  categoryLabels?: Partial<Record<string, string>>;
  /** Index of the open image, or null when closed. */
  index: number | null;
  onIndexChange: (index: number | null) => void;
}

const isSvg = (src: string) => src.endsWith(".svg");

export function ImageLightbox({ images, labels, categoryLabels, index, onIndexChange }: ImageLightboxProps) {
  const open = index !== null;
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);
  const multiple = images.length > 1;

  const close = useCallback(() => onIndexChange(null), [onIndexChange]);
  const go = useCallback(
    (delta: number) => {
      if (index === null) return;
      onIndexChange((index + delta + images.length) % images.length);
    },
    [index, images.length, onIndexChange],
  );

  // Lock page scroll, focus the dialog, and restore focus to the trigger on close.
  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      previous?.focus();
    };
  }, [open]);

  function onKeyDown(e: ReactKeyboardEvent) {
    if (e.key === "Escape") close();
    else if (e.key === "ArrowRight" && multiple) go(1);
    else if (e.key === "ArrowLeft" && multiple) go(-1);
    else if (e.key === "Tab") {
      // Keep focus inside the dialog.
      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>("button");
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  }

  if (typeof document === "undefined") return null;
  const image = index !== null ? images[index] : undefined;

  return createPortal(
    <AnimatePresence>
      {open && image && (
        <motion.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={image.caption ?? image.alt}
          onKeyDown={onKeyDown}
          className="fixed inset-0 z-[100] flex flex-col bg-black/90 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null || !multiple) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <div className="flex items-center justify-between gap-4 px-4 py-3 text-sm text-white/80 sm:px-6">
            <span className="font-mono text-xs">
              {multiple ? `${index + 1} / ${images.length}` : image.category && (categoryLabels?.[image.category] ?? image.category)}
            </span>
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label={labels.close}
              className="flex size-10 items-center justify-center rounded-lg text-white/80 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-white"
            >
              <X className="size-5" />
            </button>
          </div>

          <div className="relative flex-1" onClick={close}>
            <motion.div
              key={image.src}
              className="absolute inset-4 sm:inset-x-20 sm:inset-y-2"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="100vw"
                unoptimized={isSvg(image.src)}
                className="object-contain"
                onClick={(e) => e.stopPropagation()}
              />
            </motion.div>

            {multiple && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    go(-1);
                  }}
                  aria-label={labels.previous}
                  className="absolute top-1/2 left-2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white sm:left-5"
                >
                  <ChevronLeft className="size-5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    go(1);
                  }}
                  aria-label={labels.next}
                  className="absolute top-1/2 right-2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white sm:right-5"
                >
                  <ChevronRight className="size-5" />
                </button>
              </>
            )}
          </div>

          {image.caption && (
            <p className="mx-auto max-w-3xl px-6 py-4 text-center text-sm leading-relaxed text-white/80">
              {image.caption}
            </p>
          )}
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
