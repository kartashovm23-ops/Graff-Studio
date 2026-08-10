"use client";

import { useState } from "react";
import { faqItems } from "@/data/faq";
import { SectionBackdrop } from "@/components/SectionBackdrop";

export function FAQ() {
  const [openId, setOpenId] = useState<string | null>(faqItems[0]?.id ?? null);

  return (
    <section id="faq" aria-labelledby="faq-heading" className="graff-section bg-asphalt py-20 sm:py-28">
      <SectionBackdrop position="center bottom" />
      <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.35em] text-electric-blue">
            Good to know
          </p>
          <h2 id="faq-heading" className="mt-3 font-display text-4xl uppercase text-dirty-white sm:text-5xl">
            Frequently asked
          </h2>
        </div>

        <div className="faq-flash-panel mt-10 divide-y divide-white/10 rounded-sm border border-white/10">
          {faqItems.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;
            return (
              <div key={item.id}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="flex min-h-11 w-full items-center justify-between gap-4 px-5 py-4 text-left font-sans text-base font-medium text-dirty-white focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-electric-blue sm:px-6"
                  >
                    {item.question}
                    <span
                      aria-hidden="true"
                      className={`shrink-0 text-xl text-electric-blue transition-transform ${isOpen ? "rotate-45" : ""}`}
                    >
                      +
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="px-5 pb-5 font-sans text-sm text-muted-gray sm:px-6"
                >
                  {item.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
