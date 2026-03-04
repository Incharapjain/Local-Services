"use client";

import { useBookingStore } from "@/store/bookingStore";
import { providers } from "@/data/providers";

export default function BookingsPage() {

  const bookings = useBookingStore(
    (state) => state.bookings
  );

  return (
    <div className="max-w-3xl mx-auto">

      <h1 className="text-3xl font-bold mb-6">
        My Bookings
      </h1>

      {bookings.length === 0 && (
        <p className="text-gray-500">
          No bookings yet
        </p>
      )}

      {bookings.map((b, index) => {

       
        const provider = providers.find(
          (p) => p.id === b.providerId
        );

        return (
          <div
            key={index}
            className="
              bg-white
              shadow-md
              rounded-xl
              p-5
              mb-4
              hover:shadow-lg
              transition
            "
          >
            <p className="font-semibold text-lg">
              {provider?.name}
            </p>

            <p className="text-gray-600">
              Service: {provider?.category}
            </p>

            <p className="mt-2">
              📅 {b.date}
            </p>

            <p>
              ⏰ {b.time}
            </p>
          </div>
        );
      })}
    </div>
  );
}