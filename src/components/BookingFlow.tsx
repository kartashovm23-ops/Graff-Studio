"use client";

import { useEffect, useRef, useState } from "react";
import { artists } from "@/data/artists";
import { generateBookingReference } from "@/lib/id";
import type { BookingData, SubmittedBooking } from "@/lib/types";

const STEPS = ["Tattoo idea", "Artist", "Date & contact", "Review"] as const;

const EMPTY_BOOKING: BookingData = {
  style: "",
  placement: "",
  size: "",
  colorPreference: "",
  description: "",
  referenceFileName: null,
  artistId: "no-preference",
  preferredDate: "",
  preferredTime: "",
  fullName: "",
  email: "",
  phone: "",
  contactPreference: "",
  ageConfirmed: false,
};

const TATTOO_STYLES = [
  "Blackwork",
  "Fine Line",
  "Realism",
  "Lettering",
  "Color",
  "Not sure yet",
];

interface BookingFlowProps {
  presetArtistId?: string;
  onClose: () => void;
  onSubmitted: (booking: SubmittedBooking) => void;
}

type Errors = Partial<Record<keyof BookingData, string>>;

export function BookingFlow({ presetArtistId, onClose, onSubmitted }: BookingFlowProps) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<BookingData>(() => ({
    ...EMPTY_BOOKING,
    artistId: presetArtistId ?? "no-preference",
  }));
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, [step]);

  function update<K extends keyof BookingData>(key: K, value: BookingData[K]) {
    setData((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  function validateStep(index: number): Errors {
    const next: Errors = {};
    if (index === 0) {
      if (!data.style) next.style = "Please choose a tattoo style.";
      if (!data.placement.trim()) next.placement = "Tell us where on the body.";
      if (!data.size.trim()) next.size = "Give an approximate size.";
      if (!data.colorPreference) next.colorPreference = "Choose color or black-and-gray.";
      if (!data.description.trim() || data.description.trim().length < 10)
        next.description = "Describe your idea in at least 10 characters.";
    }
    if (index === 2) {
      if (!data.preferredDate) next.preferredDate = "Choose a preferred date.";
      if (!data.preferredTime) next.preferredTime = "Choose a preferred time.";
      if (!data.fullName.trim()) next.fullName = "Enter your full name.";
      if (!data.email.trim() || !/^\S+@\S+\.\S+$/.test(data.email))
        next.email = "Enter a valid email address.";
      if (!data.phone.trim() || data.phone.replace(/[^0-9]/g, "").length < 6)
        next.phone = "Enter a valid phone number.";
      if (!data.contactPreference) next.contactPreference = "Choose a contact preference.";
    }
    if (index === 3) {
      if (!data.ageConfirmed) next.ageConfirmed = "You must confirm you meet the age policy.";
    }
    return next;
  }

  function goNext() {
    const stepErrors = validateStep(step);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  }

  function goBack() {
    setErrors({});
    setStep((s) => Math.max(s - 1, 0));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const stepErrors = validateStep(3);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    setSubmitting(true);

    // ---------------------------------------------------------------
    // PROTOTYPE ONLY: this simulates a network request locally.
    // Connect a real API here, e.g.:
    //   const res = await fetch("/api/bookings", {
    //     method: "POST",
    //     headers: { "Content-Type": "application/json" },
    //     body: JSON.stringify(data),
    //   });
    //   const { reference } = await res.json();
    // No booking is actually created or stored anywhere yet.
    // ---------------------------------------------------------------
    await new Promise((resolve) => setTimeout(resolve, 1200));

    const submitted: SubmittedBooking = {
      ...data,
      reference: generateBookingReference(),
      submittedAt: new Date().toISOString(),
    };
    setSubmitting(false);
    onSubmitted(submitted);
  }

  const selectedArtist = artists.find((a) => a.id === data.artistId);

  return (
    <form
      onSubmit={handleSubmit}
      className="grid h-full min-h-0 grid-rows-[auto_auto_minmax(0,1fr)_auto] overflow-hidden"
      noValidate
    >
      <header className="flex items-start justify-between gap-4 border-b border-white/10 px-5 py-3 sm:px-8 sm:py-4">
        <div>
          <p className="font-sans text-xs uppercase tracking-widest text-electric-blue">
            Booking request
          </p>
          <h2
            ref={headingRef}
            tabIndex={-1}
            className="font-display text-2xl uppercase tracking-wide text-dirty-white outline-none sm:text-3xl"
          >
            {STEPS[step]}
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close booking form"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 text-xl text-dirty-white transition hover:border-electric-blue hover:text-electric-blue focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-blue"
        >
          <span aria-hidden="true">×</span>
        </button>
      </header>

      <StepIndicator step={step} />

      <div className="min-h-0 overflow-hidden px-5 py-3 sm:px-8 sm:py-5">
        {step === 0 && <StepIdea data={data} errors={errors} update={update} />}
        {step === 1 && <StepArtist data={data} update={update} />}
        {step === 2 && <StepDateContact data={data} errors={errors} update={update} />}
        {step === 3 && (
          <StepReview data={data} errors={errors} update={update} artistName={selectedArtist?.name} />
        )}
      </div>

      <footer className="flex items-center justify-between gap-3 border-t border-white/10 px-5 py-3 sm:px-8 sm:py-4">
        <button
          type="button"
          onClick={step === 0 ? onClose : goBack}
          className="min-h-11 rounded-full border border-white/20 px-5 py-2.5 font-sans text-sm font-medium text-dirty-white transition hover:border-white/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-blue"
        >
          {step === 0 ? "Cancel" : "Back"}
        </button>
        {step < STEPS.length - 1 ? (
          <button
            type="button"
            onClick={goNext}
            className="min-h-11 rounded-full bg-electric-blue px-6 py-2.5 font-sans text-sm font-semibold text-dirty-white transition hover:bg-electric-blue/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dirty-white"
          >
            Continue
          </button>
        ) : (
          <button
            type="submit"
            disabled={submitting}
            className="min-h-11 rounded-full bg-electric-blue px-6 py-2.5 font-sans text-sm font-semibold text-dirty-white transition hover:bg-electric-blue/90 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dirty-white"
          >
            {submitting ? "Sending request…" : "Send booking request"}
          </button>
        )}
      </footer>
    </form>
  );
}

function StepIndicator({ step }: { step: number }) {
  return (
    <ol className="flex items-center gap-2 border-b border-white/10 px-5 py-2 sm:px-8 sm:py-3" aria-label="Booking progress">
      {STEPS.map((label, i) => (
        <li key={label} className="flex flex-1 items-center gap-2">
          <span
            aria-current={i === step ? "step" : undefined}
            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-sans text-xs font-semibold ${
              i < step
                ? "bg-electric-blue text-dirty-white"
                : i === step
                ? "border-2 border-electric-blue text-electric-blue"
                : "border border-white/20 text-muted-gray"
            }`}
          >
            {i < step ? "✓" : i + 1}
          </span>
          <span
            className={`hidden text-xs font-sans uppercase tracking-wide sm:inline ${
              i === step ? "text-dirty-white" : "text-muted-gray"
            }`}
          >
            {label}
          </span>
          {i < STEPS.length - 1 && <span className="h-px flex-1 bg-white/10" aria-hidden="true" />}
        </li>
      ))}
    </ol>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1 text-xs leading-tight text-tape-yellow">
      {message}
    </p>
  );
}

const inputClass =
  "min-h-11 w-full rounded-lg border border-white/15 bg-asphalt/90 px-3.5 py-2 font-sans text-dirty-white placeholder:text-muted-gray focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-electric-blue";
const labelClass = "mb-1.5 block font-sans text-sm font-medium text-dirty-white";

function StepIdea({
  data,
  errors,
  update,
}: {
  data: BookingData;
  errors: Errors;
  update: <K extends keyof BookingData>(key: K, value: BookingData[K]) => void;
}) {
  return (
    <div className="grid h-full content-start gap-4 sm:grid-cols-2 sm:gap-6">
      <div className="space-y-3 sm:space-y-4">
        <fieldset aria-describedby={errors.style ? "style-error" : undefined}>
          <legend className={labelClass}>Tattoo style</legend>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {TATTOO_STYLES.map((style) => (
              <label
                key={style}
                className={`booking-choice-option ${data.style === style ? "booking-choice-option--active" : ""}`}
              >
                <input
                  type="radio"
                  name="style"
                  value={style}
                  checked={data.style === style}
                  onChange={() => update("style", style)}
                  className="sr-only"
                />
                <span>{style}</span>
              </label>
            ))}
          </div>
          <FieldError id="style-error" message={errors.style} />
        </fieldset>

        <fieldset>
          <legend className={labelClass}>Color treatment</legend>
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                ["black-and-gray", "Black & gray"],
                ["color", "Color"],
              ] as const
            ).map(([value, label]) => (
              <label
                key={value}
                className={`booking-choice-option ${
                  data.colorPreference === value ? "booking-choice-option--active" : ""
                }`}
              >
                <input
                  type="radio"
                  name="colorPreference"
                  value={value}
                  checked={data.colorPreference === value}
                  onChange={() => update("colorPreference", value)}
                  className="sr-only"
                />
                {label}
              </label>
            ))}
          </div>
          <FieldError id="colorPreference-error" message={errors.colorPreference} />
        </fieldset>

        <div>
          <label className={labelClass} htmlFor="reference-upload">
            Reference <span className="text-muted-gray">(optional)</span>
          </label>
          <input
            id="reference-upload"
            type="file"
            accept="image/*"
            className="booking-file-input sr-only"
            onChange={(e) => update("referenceFileName", e.target.files?.[0]?.name ?? null)}
          />
          <div className="booking-file-row">
            <label htmlFor="reference-upload" className="booking-file-picker">Choose file</label>
            <span className="booking-file-name" title={data.referenceFileName ?? "No file selected"}>
              {data.referenceFileName ?? "No file selected"}
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-3 sm:space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={labelClass} htmlFor="placement">
              Body placement
            </label>
            <input
              id="placement"
              type="text"
              className={inputClass}
              placeholder="e.g. forearm"
              value={data.placement}
              onChange={(e) => update("placement", e.target.value)}
              aria-invalid={!!errors.placement}
              aria-describedby={errors.placement ? "placement-error" : undefined}
            />
            <FieldError id="placement-error" message={errors.placement} />
          </div>
          <div>
            <label className={labelClass} htmlFor="size">
              Approx. size
            </label>
            <input
              id="size"
              type="text"
              className={inputClass}
              placeholder='e.g. 4" × 6"'
              value={data.size}
              onChange={(e) => update("size", e.target.value)}
              aria-invalid={!!errors.size}
              aria-describedby={errors.size ? "size-error" : undefined}
            />
            <FieldError id="size-error" message={errors.size} />
          </div>
        </div>

        <div>
          <label className={labelClass} htmlFor="description">
            Describe your idea
          </label>
          <textarea
            id="description"
            rows={4}
            maxLength={400}
            className={`${inputClass} h-20 resize-none sm:h-36`}
            placeholder="Concept, references and meaning behind it…"
            value={data.description}
            onChange={(e) => update("description", e.target.value)}
            aria-invalid={!!errors.description}
            aria-describedby={errors.description ? "description-error" : undefined}
          />
          <div className="flex items-start justify-between gap-3">
            <FieldError id="description-error" message={errors.description} />
            <span className="mt-1 shrink-0 font-sans text-[10px] text-muted-gray">
              {data.description.length}/400
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function StepArtist({
  data,
  update,
}: {
  data: BookingData;
  update: <K extends keyof BookingData>(key: K, value: BookingData[K]) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-4 font-sans text-sm text-muted-gray">
        Choose the artist you&rsquo;d like to work with, or leave it to us.
      </legend>
      <div className="grid gap-3 sm:grid-cols-2">
        {artists.map((artist) => (
          <label
            key={artist.id}
            className={`flex min-h-11 cursor-pointer items-start gap-3 rounded-xl border p-4 ${
              data.artistId === artist.id
                ? "border-electric-blue bg-electric-blue/10"
                : "border-white/15"
            }`}
          >
            <input
              type="radio"
              name="artistId"
              value={artist.id}
              checked={data.artistId === artist.id}
              onChange={() => update("artistId", artist.id)}
              className="mt-1 h-4 w-4 accent-electric-blue"
            />
            <span>
              <span className="block font-sans font-semibold text-dirty-white">{artist.name}</span>
              <span className="block font-sans text-sm text-muted-gray">{artist.specialties}</span>
            </span>
          </label>
        ))}
        <label
          className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border p-4 sm:col-span-2 ${
            data.artistId === "no-preference"
              ? "border-electric-blue bg-electric-blue/10"
              : "border-white/15"
          }`}
        >
          <input
            type="radio"
            name="artistId"
            value="no-preference"
            checked={data.artistId === "no-preference"}
            onChange={() => update("artistId", "no-preference")}
            className="h-4 w-4 accent-electric-blue"
          />
          <span className="font-sans font-semibold text-dirty-white">No preference</span>
        </label>
      </div>
    </fieldset>
  );
}

function StepDateContact({
  data,
  errors,
  update,
}: {
  data: BookingData;
  errors: Errors;
  update: <K extends keyof BookingData>(key: K, value: BookingData[K]) => void;
}) {
  return (
    <div className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="preferredDate">
            Preferred date
          </label>
          <input
            id="preferredDate"
            type="date"
            className={inputClass}
            value={data.preferredDate}
            onChange={(e) => update("preferredDate", e.target.value)}
            aria-invalid={!!errors.preferredDate}
            aria-describedby={errors.preferredDate ? "preferredDate-error" : undefined}
          />
          <FieldError id="preferredDate-error" message={errors.preferredDate} />
        </div>
        <div>
          <label className={labelClass} htmlFor="preferredTime">
            Preferred time
          </label>
          <input
            id="preferredTime"
            type="time"
            className={inputClass}
            value={data.preferredTime}
            onChange={(e) => update("preferredTime", e.target.value)}
            aria-invalid={!!errors.preferredTime}
            aria-describedby={errors.preferredTime ? "preferredTime-error" : undefined}
          />
          <FieldError id="preferredTime-error" message={errors.preferredTime} />
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="fullName">
          Full name
        </label>
        <input
          id="fullName"
          type="text"
          autoComplete="name"
          className={inputClass}
          value={data.fullName}
          onChange={(e) => update("fullName", e.target.value)}
          aria-invalid={!!errors.fullName}
          aria-describedby={errors.fullName ? "fullName-error" : undefined}
        />
        <FieldError id="fullName-error" message={errors.fullName} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="email">
            Email
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            className={inputClass}
            value={data.email}
            onChange={(e) => update("email", e.target.value)}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          <FieldError id="email-error" message={errors.email} />
        </div>
        <div>
          <label className={labelClass} htmlFor="phone">
            Phone
          </label>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            className={inputClass}
            value={data.phone}
            onChange={(e) => update("phone", e.target.value)}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "phone-error" : undefined}
          />
          <FieldError id="phone-error" message={errors.phone} />
        </div>
      </div>

      <fieldset>
        <legend className={labelClass}>Preferred contact method</legend>
        <div className="flex flex-wrap gap-3">
          {(
            [
              ["email", "Email"],
              ["phone", "Phone"],
              ["either", "Either"],
            ] as const
          ).map(([value, label]) => (
            <label
              key={value}
              className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-4 py-2 font-sans text-sm ${
                data.contactPreference === value
                  ? "border-electric-blue bg-electric-blue/10 text-dirty-white"
                  : "border-white/15 text-muted-gray"
              }`}
            >
              <input
                type="radio"
                name="contactPreference"
                value={value}
                checked={data.contactPreference === value}
                onChange={() => update("contactPreference", value)}
                className="h-4 w-4 accent-electric-blue"
              />
              {label}
            </label>
          ))}
        </div>
        <FieldError id="contactPreference-error" message={errors.contactPreference} />
      </fieldset>
    </div>
  );
}

function StepReview({
  data,
  errors,
  update,
  artistName,
}: {
  data: BookingData;
  errors: Errors;
  update: <K extends keyof BookingData>(key: K, value: BookingData[K]) => void;
  artistName?: string;
}) {
  const rows: [string, string][] = [
    ["Style", data.style || "—"],
    ["Placement", data.placement || "—"],
    ["Size", data.size || "—"],
    ["Color", data.colorPreference === "color" ? "Color" : data.colorPreference === "black-and-gray" ? "Black & gray" : "—"],
    ["Reference image", data.referenceFileName ?? "None attached"],
    ["Artist", artistName ?? "No preference"],
    ["Preferred date", data.preferredDate || "—"],
    ["Preferred time", data.preferredTime || "—"],
    ["Name", data.fullName || "—"],
    ["Email", data.email || "—"],
    ["Phone", data.phone || "—"],
    ["Contact preference", data.contactPreference || "—"],
  ];

  return (
    <div className="grid h-full content-start gap-3 sm:gap-4">
      <dl className="grid grid-cols-2 gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-3">
        {rows.map(([label, value]) => (
          <div key={label} className="min-w-0 bg-charcoal px-3 py-2 font-sans text-xs sm:py-2.5">
            <dt className="text-[10px] uppercase tracking-wider text-muted-gray">{label}</dt>
            <dd className="mt-0.5 truncate text-dirty-white" title={value}>{value}</dd>
          </div>
        ))}
      </dl>

      {data.description && (
        <div className="border border-white/10 p-3">
          <p className="font-sans text-[10px] uppercase tracking-wider text-muted-gray">Idea description</p>
          <p className="mt-1 line-clamp-2 font-sans text-xs text-dirty-white" title={data.description}>
            {data.description}
          </p>
        </div>
      )}

      <div className="border border-electric-blue/40 bg-electric-blue/10 p-3 font-sans text-xs leading-relaxed text-dirty-white sm:text-sm">
        This is a <strong>booking request</strong>, not a confirmed appointment. Your session is
        confirmed only after Studio Graff reviews it and contacts you.
      </div>

      <div>
      <label className="flex items-start gap-3 font-sans text-xs leading-relaxed text-dirty-white sm:text-sm">
        <input
          type="checkbox"
          className="mt-0.5 h-5 w-5 accent-electric-blue"
          checked={data.ageConfirmed}
          onChange={(e) => update("ageConfirmed", e.target.checked)}
          aria-invalid={!!errors.ageConfirmed}
          aria-describedby={errors.ageConfirmed ? "ageConfirmed-error" : undefined}
        />
        <span>
          I confirm I am 18 years of age or older, in line with Studio Graff&rsquo;s age policy.
        </span>
      </label>
      <FieldError id="ageConfirmed-error" message={errors.ageConfirmed} />
      </div>
    </div>
  );
}
