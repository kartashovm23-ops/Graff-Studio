import type { SubmittedBooking } from "@/lib/types";

function pad(n: number) {
  return n.toString().padStart(2, "0");
}

/** Formats a date + time string pair into a UTC-agnostic local ICS timestamp. */
function toIcsDate(dateStr: string, timeStr: string) {
  const [year, month, day] = dateStr.split("-").map(Number);
  const [hour, minute] = (timeStr || "12:00").split(":").map(Number);
  if (!year || !month || !day) return null;
  const d = new Date(year, month - 1, day, hour || 12, minute || 0);
  return (
    `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T` +
    `${pad(d.getHours())}${pad(d.getMinutes())}00`
  );
}

function escapeIcsText(text: string) {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\n/g, "\\n");
}

export function buildIcsContent(booking: SubmittedBooking, artistName: string) {
  const start = toIcsDate(booking.preferredDate, booking.preferredTime);
  const startDate = start ?? "";
  // Default one hour duration when we can't compute a real end time.
  const endFallback = start ? start : "";

  const summary = `Studio Graff tattoo request — ${booking.style || "Custom piece"}`;
  const description = escapeIcsText(
    `Booking reference: ${booking.reference}\n` +
      `Artist: ${artistName}\n` +
      `Style: ${booking.style || "Not specified"}\n` +
      `This is a booking REQUEST. It is confirmed only once the studio contacts you.`
  );

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Studio Graff//Booking Request//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:${booking.reference}@studiograff.example`,
    `DTSTAMP:${(booking.submittedAt || new Date().toISOString()).replace(/[-:]/g, "").split(".")[0]}Z`,
    startDate ? `DTSTART:${startDate}` : undefined,
    endFallback ? `DTEND:${endFallback}` : undefined,
    `SUMMARY:${escapeIcsText(summary)}`,
    `DESCRIPTION:${description}`,
    "LOCATION:Studio Graff\\, Havnegade 14\\, 4700 Næstved\\, Denmark",
    "STATUS:TENTATIVE",
    "END:VEVENT",
    "END:VCALENDAR",
  ].filter(Boolean);

  return lines.join("\r\n");
}

export function downloadIcsFile(booking: SubmittedBooking, artistName: string) {
  const content = buildIcsContent(booking, artistName);
  const blob = new Blob([content], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `studio-graff-${booking.reference}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
