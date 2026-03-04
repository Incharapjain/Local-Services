"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">

        <h1 className="text-xl font-bold text-blue-600">
          LocalServe
        </h1>

        <div className="space-x-6 font-medium">
          <Link href="/" className="hover:text-blue-600">
            Home
          </Link>

          <Link href="/services" className="hover:text-blue-600">
            Services
          </Link>

          <Link href="/bookings" className="hover:text-blue-600">
            Bookings
          </Link>

          <Link href="/login" className="hover:text-blue-600">
            Login
          </Link>
        </div>

      </div>
    </nav>
  );
}