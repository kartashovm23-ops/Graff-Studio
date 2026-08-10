"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { useBodyScrollLock } from "@/hooks/useBodyScrollLock";
import type { GalleryItem } from "@/lib/types";

interface GalleryLightboxProps {
  items: GalleryItem[];
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}

export function GalleryLightbox({ items, index, onIndexChange, onClose }: GalleryLightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const [portalRoot, setPortalRoot] = useState<HTMLElement | null>(null);
  useFocusTrap(dialogRef, portalRoot !== null);
  useBodyScrollLock(true);

  const item = items[index];

  useEffect(() => {
    setPortalRoot(document.body);
  }, []);

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onIndexChange((index + 1) % items.length);
      if (e.key === "ArrowLeft") onIndexChange((index - 1 + items.length) % items.length);
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [index, items.length, onIndexChange, onClose]);

  if (!item || !portalRoot) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center overscroll-none bg-asphalt/95 p-3 backdrop-blur-sm sm:p-6"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={`${item.title} artwork detail`}
        tabIndex={-1}
        className="relative grid h-[calc(100dvh-1.5rem)] w-full max-w-5xl grid-rows-[minmax(0,1fr)_auto] gap-3 outline-none sm:h-[calc(100dvh-3rem)] sm:gap-4"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close artwork detail"
          className="absolute right-3 top-3 z-20 flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-black/85 text-3xl leading-none text-dirty-white shadow-xl transition hover:border-electric-blue hover:bg-electric-blue focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-blue sm:right-4 sm:top-4"
        >
          <span aria-hidden="true">×</span>
        </button>

        <div className="relative min-h-0 w-full overflow-hidden rounded-xl bg-black sm:rounded-2xl">
          <Image
            src={item.image}
            alt={`${item.title} — ${item.style} tattoo by ${item.artist}`}
            fill
            sizes="(min-width: 768px) 768px, 100vw"
            className="object-contain"
            priority
          />
        </div>

        <div className="flex min-h-20 items-center justify-between gap-3 rounded-xl bg-charcoal p-3 sm:gap-4 sm:p-4">
          <div>
            <h3 className="font-display text-xl uppercase text-dirty-white">{item.title}</h3>
            <p className="font-sans text-sm text-muted-gray">
              {item.style} · {item.artist}
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => onIndexChange((index - 1 + items.length) % items.length)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-dirty-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-blue"
              aria-label="Previous artwork"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={() => onIndexChange((index + 1) % items.length)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-dirty-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-blue"
              aria-label="Next artwork"
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </div>,
    portalRoot
  );
}
