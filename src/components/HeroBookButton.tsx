"use client";

import { useBooking } from "@/components/BookingProvider";

export function HeroBookButton() {
  const { openBooking } = useBooking();

  return (
    <button
      type="button"
      onClick={() => openBooking()}
      className="graff-hero__booking"
    >
      Book a session
    </button>
  );
}
