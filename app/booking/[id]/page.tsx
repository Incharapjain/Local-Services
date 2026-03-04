"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { useBookingStore } from "@/store/bookingStore";

export default function BookingPage() {

  
  const params = useParams();
  const id = params.id as string;

  const addBooking = useBookingStore(
    (state) => state.addBooking
  );

  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [success, setSuccess] = useState(false);

  const handleBooking = () => {

    if (!date || !time) {
      alert("Please select date and time");
      return;
    }

    addBooking({
      providerId: id,
      date,
      time,
    });

    setSuccess(true);
  };

  return (
    <div className="max-w-md mx-auto border p-6 rounded shadow">

      <h1 className="text-xl font-bold mb-4">
        Book Service
      </h1>

      <input
        type="date"
        className="border p-2 block mb-3 w-full"
        onChange={(e) => setDate(e.target.value)}
      />

      <input
        type="time"
        className="border p-2 block mb-3 w-full"
        onChange={(e) => setTime(e.target.value)}
      />

      <button
        onClick={handleBooking}
        className="bg-green-600 text-white px-4 py-2 rounded"
      >
        Confirm Booking
      </button>

      {success && (
        <div className="bg-green-100 p-4 mt-4 rounded">
          ✅ Booking Confirmed!
        </div>
      )}

    </div>
  );
}