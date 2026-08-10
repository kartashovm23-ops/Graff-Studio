import { SectionBackdrop } from "@/components/SectionBackdrop";

const STEPS = [
  {
    number: "01",
    title: "Tell us your idea",
    description:
      "Submit a booking request with your concept, placement and any reference images you have.",
  },
  {
    number: "02",
    title: "Meet your artist",
    description:
      "Your matched artist reviews the idea and, where needed, arranges a short consultation.",
  },
  {
    number: "03",
    title: "Confirm your session",
    description: "Once details and deposit are settled, your session is locked into the calendar.",
  },
];

export function Process() {
  return (
    <section id="process" aria-labelledby="process-heading" className="graff-section bg-asphalt py-20 sm:py-28">
      <SectionBackdrop position="right center" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.35em] text-electric-blue">
            How it works
          </p>
          <h2 id="process-heading" className="mt-3 font-display text-4xl uppercase text-dirty-white sm:text-5xl">
            From idea to ink
          </h2>
        </div>

        <ol className="mt-12 grid gap-8 sm:grid-cols-3">
          {STEPS.map((step) => (
            <li key={step.number} className="process-sheet relative p-6 pt-10 sm:p-8 sm:pt-12">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-4 left-0 select-none font-display text-8xl text-spray-purple/15 sm:text-9xl"
              >
                {step.number}
              </span>
              <div className="relative">
                <h3 className="font-display text-xl uppercase text-dirty-white sm:text-2xl">
                  {step.title}
                </h3>
                <p className="mt-2 font-sans text-sm text-muted-gray">{step.description}</p>
              </div>
            </li>
          ))}
        </ol>

        <p id="age-policy" className="mt-14 max-w-3xl rounded-xl border border-tape-yellow/30 bg-tape-yellow/5 p-5 font-sans text-sm text-dirty-white/90">
          <strong className="text-tape-yellow">Age policy:</strong> Online booking is available for
          adults aged 18+. Any exception must follow local law and be discussed directly with the
          studio and a parent or legal guardian.
        </p>
      </div>
    </section>
  );
}
