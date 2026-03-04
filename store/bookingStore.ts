import { create } from "zustand";

interface Booking {
  providerId: string;
  date: string;
  time: string;
}

interface BookingStore {
  bookings: Booking[];
  addBooking: (booking: Booking) => void;
}

export const useBookingStore = create<BookingStore>((set) => ({
  bookings: [],

  addBooking: (booking) =>
    set((state) => ({
      bookings: [...state.bookings, booking],
    })),
}));