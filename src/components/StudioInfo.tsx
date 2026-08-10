import { SectionBackdrop } from "@/components/SectionBackdrop";
import { studioInfo } from "@/data/studio";

export function StudioInfo() {
  return (
    <section
      id="studio"
      aria-labelledby="studio-heading"
      className="graff-section flex min-h-[820px] items-center bg-charcoal py-20 sm:py-28"
    >
      <SectionBackdrop variant="artist" position="64% center" />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="studio-info-panel max-w-2xl p-6 sm:p-10 lg:p-12">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.35em] text-electric-blue">
            The studio
          </p>
          <h2 id="studio-heading" className="mt-3 font-display text-4xl uppercase text-dirty-white sm:text-5xl">
            Built on the wall,
            <br /> not the badge.
          </h2>
          <p className="mt-4 font-sans text-sm text-muted-gray sm:text-base">
            Studio Graff started as a crew of street artists who picked up machines. The studio
            keeps that raw, collaborative energy — every piece is drawn from scratch with the
            client in the room, in a space that feels more like a gallery than a clinic.
          </p>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div>
              <h3 className="font-sans text-sm font-semibold uppercase tracking-wide text-dirty-white">
                Address <span className="font-normal normal-case text-muted-gray">(demo content)</span>
              </h3>
              <address className="mt-1 font-sans text-sm not-italic text-muted-gray">
                {studioInfo.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </div>

            <div>
              <h3 className="font-sans text-sm font-semibold uppercase tracking-wide text-dirty-white">
                Opening hours <span className="font-normal normal-case text-muted-gray">(demo content)</span>
              </h3>
              <dl className="mt-1 space-y-0.5 font-sans text-sm text-muted-gray">
                {studioInfo.hours.map((h) => (
                  <div key={h.day} className="flex justify-between gap-4">
                    <dt>{h.day}</dt>
                    <dd>{h.time}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <h3 className="font-sans text-sm font-semibold uppercase tracking-wide text-dirty-white">
                Email <span className="font-normal normal-case text-muted-gray">(demo content)</span>
              </h3>
              <a
                href={`mailto:${studioInfo.email}`}
                className="mt-1 block font-sans text-sm text-electric-blue hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-blue"
              >
                {studioInfo.email}
              </a>
            </div>

            <div>
              <h3 className="font-sans text-sm font-semibold uppercase tracking-wide text-dirty-white">
                Phone <span className="font-normal normal-case text-muted-gray">(demo content)</span>
              </h3>
              <a
                href={`tel:${studioInfo.phone.replace(/\s/g, "")}`}
                className="mt-1 block font-sans text-sm text-electric-blue hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-blue"
              >
                {studioInfo.phone}
              </a>
            </div>
          </div>

          <div className="mt-8 aspect-[16/6] w-full border border-white/10 bg-[radial-gradient(circle_at_center,rgba(19,93,255,0.14),transparent_48%),linear-gradient(90deg,transparent_24px,rgba(255,255,255,0.05)_25px),linear-gradient(0deg,transparent_24px,rgba(255,255,255,0.05)_25px)] bg-[length:auto,25px_25px,25px_25px]" role="img" aria-label="Map placeholder showing the studio location (demo content)">
            <div className="flex h-full items-center justify-center font-sans text-xs uppercase tracking-widest text-muted-gray">
              Map placeholder — demo content
            </div>
          </div>

          <p className="mt-6 font-sans text-sm text-muted-gray">
            <strong className="text-dirty-white">Accessibility:</strong> {studioInfo.accessibility}
          </p>
        </div>
      </div>
    </section>
  );
}
