"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { BookingModal } from "@/components/BookingModal";

interface BookingContextValue {
  isOpen: boolean;
  openBooking: (artistId?: string) => void;
  closeBooking: () => void;
  presetArtistId: string | undefined;
}

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [presetArtistId, setPresetArtistId] = useState<string | undefined>(undefined);

  const openBooking = useCallback((artistId?: string) => {
    setPresetArtistId(artistId);
    setIsOpen(true);
  }, []);

  const closeBooking = useCallback(() => {
    setIsOpen(false);
  }, []);

  const value = useMemo(
    () => ({ isOpen, openBooking, closeBooking, presetArtistId }),
    [isOpen, openBooking, closeBooking, presetArtistId]
  );

  return (
    <BookingContext.Provider value={value}>
      {children}
      <BookingModal />
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used within a BookingProvider");
  return ctx;
}
