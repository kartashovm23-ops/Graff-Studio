"use client";

import { useEffect, useRef, useState } from "react";
import { useBooking } from "@/components/BookingProvider";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { useBodyScrollLock } from "@/hooks/useBodyScrollLock";
import { BookingFlow } from "@/components/BookingFlow";
import { BookingSuccess } from "@/components/BookingSuccess";
import type { SubmittedBooking } from "@/lib/types";

export function BookingModal() {
  const { isOpen, closeBooking, presetArtistId } = useBooking();
  const dialogRef = useRef<HTMLDivElement>(null);
  const [submitted, setSubmitted] = useState<SubmittedBooking | null>(null);

  useFocusTrap(dialogRef, isOpen);
  useBodyScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) return;
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") closeBooking();
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [isOpen, closeBooking]);

  // Reset back to the form a moment after close so the closing transition
  // doesn't visibly flash the form again.
  function handleClose() {
    closeBooking();
    window.setTimeout(() => setSubmitted(null), 300);
  }

  if (!isOpen) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden backdrop-blur-md ${
        submitted ? "bg-black p-0" : "bg-asphalt/85 p-0 sm:p-4"
      }`}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={submitted ? "Booking request received" : "Book a session"}
        tabIndex={-1}
        className={`relative flex h-[100svh] w-full flex-col overflow-hidden text-dirty-white shadow-2xl outline-none ${
          submitted
            ? "max-w-none bg-black"
            : "max-w-5xl bg-charcoal sm:h-[min(800px,calc(100svh-2rem))] sm:rounded-2xl"
        }`}
      >
        {submitted ? (
          <BookingSuccess booking={submitted} onClose={handleClose} />
        ) : (
          <BookingFlow
            presetArtistId={presetArtistId}
            onClose={handleClose}
            onSubmitted={(booking) => setSubmitted(booking)}
          />
        )}
      </div>
    </div>
  );
}
