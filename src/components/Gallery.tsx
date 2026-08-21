"use client";

import { useState } from "react";
import Image from "next/image";
import { galleryItems, galleryFilters, type GalleryFilter } from "@/data/gallery";
import { GalleryLightbox } from "@/components/GalleryLightbox";
import { SectionBackdrop } from "@/components/SectionBackdrop";

export function Gallery() {
  const [filter, setFilter] = useState<GalleryFilter>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filtered =
    filter === "All" ? galleryItems : galleryItems.filter((item) => item.style === filter);

  return (
    <section id="work" aria-labelledby="work-heading" className="graff-section bg-asphalt pb-20 pt-28 sm:pb-28 sm:pt-36">
      <SectionBackdrop position="center 34%" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.35em] text-electric-blue">
            Gallery
          </p>
          <h2 id="work-heading" className="mt-3 font-display text-4xl uppercase text-dirty-white sm:text-5xl">
            Fresh ink
          </h2>
        </div>

        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter gallery by style">
          {galleryFilters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={`min-h-11 rounded-full border px-5 py-2 font-sans text-sm font-medium transition ${
                filter === f
                  ? "border-electric-blue bg-electric-blue text-dirty-white"
                  : "border-white/15 text-muted-gray hover:border-white/40 hover:text-dirty-white"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <ul className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3 [&>li]:mb-4">
          {filtered.map((item) => {
            const globalIndex = filtered.indexOf(item);
            return (
              <li key={item.id} className="break-inside-avoid">
                <button
                  type="button"
                  onClick={() => setActiveIndex(globalIndex)}
                  className={`graff-gallery-card group relative block w-full overflow-hidden rounded-sm text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-blue ${
                    item.tall ? "aspect-[2/3]" : "aspect-[3/4]"
                  }`}
                >
                  <Image
                    src={item.image}
                    alt={`${item.title} — ${item.style} tattoo by ${item.artist}`}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="bg-charcoal object-cover"
                    style={{ objectPosition: item.focalPoint ?? "center" }}
                  />
                  <span className="sr-only">{item.title}</span>
                </button>
                <div className="mt-2 flex items-baseline justify-between font-sans text-sm">
                  <span className="font-medium text-dirty-white">{item.title}</span>
                  <span className="text-muted-gray">{item.style}</span>
                </div>
              </li>
            );
          })}
        </ul>

        {activeIndex !== null && (
          <GalleryLightbox
            items={filtered}
            index={activeIndex}
            onIndexChange={setActiveIndex}
            onClose={() => setActiveIndex(null)}
          />
        )}
      </div>
    </section>
  );
}
