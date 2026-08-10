"use client";

import Image from "next/image";
import { artists } from "@/data/artists";
import type { SubmittedBooking } from "@/lib/types";

interface BookingSuccessProps {
  booking: SubmittedBooking;
  onClose: () => void;
}

export function BookingSuccess({ booking, onClose }: BookingSuccessProps) {
  const artistName = artists.find((artist) => artist.id === booking.artistId)?.name ?? "No preference";
  const formattedDate = booking.preferredDate
    ? new Intl.DateTimeFormat("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }).format(new Date(`${booking.preferredDate}T00:00:00`))
    : "To be arranged";

  function handleArtistsClick() {
    onClose();
    window.setTimeout(() => {
      document.querySelector("#artists")?.scrollIntoView({ behavior: "smooth" });
    }, 320);
  }

  const receiptRows = [
    ["Style", booking.style || "Not specified"],
    ["Placement", booking.placement || "Not specified"],
    ["Date", formattedDate],
    ["Time", booking.preferredTime || "To be arranged"],
    ["Artist", artistName],
    ["Ref", booking.reference],
  ];

  return (
    <section className="booking-success" aria-labelledby="booking-success-title">
      <div className="booking-success__media" aria-hidden="true">
        <Image
          src="/images/studio-graff-scene.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="booking-success__image"
        />
        <div className="booking-success__shade" />
        <div className="booking-success__grain" />
      </div>

      <button
        type="button"
        onClick={onClose}
        aria-label="Close confirmation"
        className="booking-success__close"
      >
        <span aria-hidden="true">×</span>
      </button>

      <div className="booking-success__copy">
        <p className="booking-success__eyebrow">Tattoo studio</p>
        <h2 id="booking-success-title" className="booking-success__title">
          Your mark<br />is next.
        </h2>

        <div className="booking-success__status">
          <span className="booking-success__check" aria-hidden="true">✓</span>
          <div>
            <p>Request received</p>
            <span>We&rsquo;ll reply within 24 hours.</span>
          </div>
        </div>

        <p className="booking-success__demo-note">
          Demo preview — the request has not been sent to the studio yet.
        </p>

        <div className="booking-success__actions">
          <button type="button" onClick={onClose}>Back home</button>
          <button type="button" onClick={handleArtistsClick}>Meet the artists</button>
        </div>
      </div>

      <article className="booking-receipt" aria-label="Booking request summary">
        <div className="booking-receipt__brand">Studio Graff</div>
        <div className="booking-receipt__emblem" aria-hidden="true">✦</div>
        <h3>Request received</h3>
        <p className="booking-receipt__reply">We&rsquo;ll reply within 24 hours</p>

        <dl>
          {receiptRows.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd title={value}>{value}</dd>
            </div>
          ))}
        </dl>

        <p className="booking-receipt__signoff">Leave your mark.</p>
      </article>
    </section>
  );
}
