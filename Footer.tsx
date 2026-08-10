"use client";

import { useEffect, useState } from "react";
import { useBooking } from "@/components/BookingProvider";
import { studioInfo } from "@/data/studio";

const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Artists", href: "#artists" },
  { label: "Studio", href: "#studio" },
  { label: "FAQ", href: "#faq" },
];

// `new Date().getFullYear()` reads the local clock. Server and client can
// evaluate it at different instants (most visibly right at a New Year
// rollover), which makes rendering it directly in JSX a hydration hazard.
// We render this fixed literal on both the server and the client's first
// pass — guaranteeing an identical hydration render — then correct it
// client-side after mount via useEffect, well after hydration has settled.
const FALLBACK_YEAR = 2026;

export function Footer() {
  const { openBooking } = useBooking();
  const [year, setYear] = useState(FALLBACK_YEAR);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer id="contact" className="graff-footer relative pt-16 text-dirty-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 pb-16 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div className="lg:col-span-2">
          <p className="font-display text-2xl tracking-widest">STUDIO GRAFF</p>
          <p className="mt-3 max-w-sm font-sans text-sm text-muted-gray">
            Custom tattoos shaped by street culture, personal stories and original artwork. No
            copies. No shortcuts.
          </p>
          <button
            type="button"
            onClick={() => openBooking()}
            className="mt-6 min-h-11 rounded-full bg-electric-blue px-6 py-2.5 font-sans text-sm font-semibold uppercase tracking-wide text-dirty-white transition hover:bg-electric-blue/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dirty-white"
          >
            Book a session
          </button>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-sans text-sm font-semibold uppercase tracking-wide text-dirty-white">
            Navigate
          </h2>
          <ul className="mt-3 space-y-2">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="font-sans text-sm text-muted-gray hover:text-dirty-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-blue"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-sans text-sm font-semibold uppercase tracking-wide text-dirty-white">
            Contact <span className="font-normal normal-case text-muted-gray">(demo)</span>
          </h2>
          <ul className="mt-3 space-y-2 font-sans text-sm text-muted-gray">
            <li>
              <a href={`mailto:${studioInfo.email}`} className="hover:text-dirty-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-blue">
                {studioInfo.email}
              </a>
            </li>
            <li>
              <a href={`tel:${studioInfo.phone.replace(/\s/g, "")}`} className="hover:text-dirty-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-blue">
                {studioInfo.phone}
              </a>
            </li>
            <li className="flex gap-3 pt-1">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-dirty-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-blue"
              >
                Instagram
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-dirty-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-blue"
              >
                TikTok
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 font-sans text-xs text-muted-gray sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Studio Graff. Fictional studio for demonstration purposes.</p>
          <div className="flex gap-4">
            <a href="#age-policy" className="hover:text-dirty-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-blue">
              Age policy
            </a>
            <a href="/privacy" className="hover:text-dirty-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-blue">
              Privacy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
