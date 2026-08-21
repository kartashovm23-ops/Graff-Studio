export type GalleryStyle =
  | "Blackwork"
  | "Fine Line"
  | "Realism"
  | "Lettering"
  | "Color";

export type FlashIcon =
  | "snake"
  | "rose"
  | "flame"
  | "eye"
  | "tiger"
  | "script";

export interface GalleryItem {
  id: string;
  title: string;
  style: GalleryStyle;
  artist: string;
  icon: FlashIcon;
  gradient: [string, string];
  image: string;
  /** Taller cards create the masonry effect. */
  tall?: boolean;
  /**
   * CSS object-position for the card thumbnail (e.g. "center", "center 30%").
   * Lets a specific crop keep the tattoo's key detail in frame when the
   * source photo's aspect ratio doesn't exactly match the card. Defaults
   * to "center" when omitted.
   */
  focalPoint?: string;
}

export interface Artist {
  id: string;
  name: string;
  specialties: string;
  bio: string;
  icon: FlashIcon;
  gradient: [string, string];
  image: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export type ContactPreference = "email" | "phone" | "either";
export type ColorPreference = "black-and-gray" | "color";

export interface BookingData {
  // Step 1 — idea
  style: string;
  placement: string;
  size: string;
  colorPreference: ColorPreference | "";
  description: string;
  referenceFileName: string | null;
  // Step 2 — artist
  artistId: string | "no-preference";
  // Step 3 — date & contact
  preferredDate: string;
  preferredTime: string;
  fullName: string;
  email: string;
  phone: string;
  contactPreference: ContactPreference | "";
  // Step 4 — confirmation
  ageConfirmed: boolean;
}

export interface SubmittedBooking extends BookingData {
  reference: string;
  submittedAt: string;
}
