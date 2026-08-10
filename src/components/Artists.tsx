import { artists } from "@/data/artists";
import { ArtistCard } from "@/components/ArtistCard";
import { SectionBackdrop } from "@/components/SectionBackdrop";

export function Artists() {
  return (
    <section id="artists" aria-labelledby="artists-heading" className="graff-section bg-charcoal py-20 sm:py-28">
      <SectionBackdrop position="left center" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.35em] text-electric-blue">
            The crew
          </p>
          <h2 id="artists-heading" className="mt-3 font-display text-4xl uppercase text-dirty-white sm:text-5xl">
            Meet the crew
          </h2>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {artists.map((artist) => (
            <ArtistCard key={artist.id} artist={artist} />
          ))}
        </div>
      </div>
    </section>
  );
}
