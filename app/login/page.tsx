"use client";

import { useState } from "react";
import Link from "next/link";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!email.includes("@")) {
      alert("Invalid Email");
      return;
    }

    alert("Login Successful (UI Only)");
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center">

      {/* LOGIN CARD */}
      <div
        className="
        bg-white
        shadow-xl
        rounded-2xl
        p-8
        w-full
        max-w-md
        hover:shadow-2xl
        transition
      "
      >
        {/* TITLE */}
        <h1 className="text-3xl font-bold text-center mb-6">
          Welcome Back 👋
        </h1>

        {/* EMAIL */}
        <div className="mb-4">
          <label className="block mb-1 font-medium">
            Email
          </label>

          <input
            type="email"
            placeholder="Enter your email"
            className="
              w-full
              border
              rounded-lg
              p-3
              focus:outline-none
              focus:ring-2
              focus:ring-blue-500
            "
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        {/* PASSWORD */}
        <div className="mb-6">
          <label className="block mb-1 font-medium">
            Password
          </label>

          <input
            type="password"
            placeholder="Enter password"
            className="
              w-full
              border
              rounded-lg
              p-3
              focus:outline-none
              focus:ring-2
              focus:ring-blue-500
            "
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {/* LOGIN BUTTON */}
        <button
          onClick={handleLogin}
          className="
            w-full
            bg-blue-600
            text-white
            py-3
            rounded-lg
            font-semibold
            hover:bg-blue-700
            transition
            shadow-md
          "
        >
          Login
        </button>

        {/* EXTRA TEXT */}
        <p className="text-center text-gray-500 mt-4 text-sm">
  Don't have an account?{" "}
  <Link
    href="/signup"
    className="text-blue-600 font-medium hover:underline"
  >
    Sign Up
  </Link>
</p>

      </div>
    </div>
  );
}