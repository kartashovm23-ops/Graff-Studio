"use client";

import { useBooking } from "@/components/BookingProvider";
import Image from "next/image";
import type { Artist } from "@/lib/types";

export function ArtistCard({ artist }: { artist: Artist }) {
  const { openBooking } = useBooking();

  return (
    <article className="artist-dossier flex flex-col overflow-hidden border border-white/10">
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <Image
          src={artist.image}
          alt={`${artist.name}, Studio Graff tattoo artist`}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-500 hover:scale-[1.025]"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-2xl uppercase text-dirty-white">{artist.name}</h3>
        <p className="mt-1 font-sans text-sm font-medium text-electric-blue">{artist.specialties}</p>
        <p className="mt-3 flex-1 font-sans text-sm text-muted-gray">{artist.bio}</p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={`#work`}
            className="min-h-11 flex-1 rounded-full border border-white/20 px-4 py-2.5 text-center font-sans text-sm font-semibold text-dirty-white transition hover:border-white/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-blue"
          >
            View work
          </a>
          <button
            type="button"
            onClick={() => openBooking(artist.id)}
            className="min-h-11 flex-1 rounded-full bg-electric-blue px-4 py-2.5 text-center font-sans text-sm font-semibold text-dirty-white transition hover:bg-electric-blue/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dirty-white"
          >
            Book with artist
          </button>
        </div>
      </div>
    </article>
  );
}
