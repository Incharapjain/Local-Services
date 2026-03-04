"use client";

import { useState } from "react";
import Link from "next/link";

export default function Signup() {

  const [name,setName]=useState("");
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");

  const handleSignup=()=>{

    if(!email.includes("@")){
      alert("Invalid Email");
      return;
    }

    alert("Account Created ✅ (UI Only)");
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center">

      <div className="
        bg-white
        shadow-xl
        rounded-2xl
        p-8
        w-full
        max-w-md
      ">

        <h1 className="text-3xl font-bold text-center mb-6">
          Create Account 🚀
        </h1>

        <input
          placeholder="Full Name"
          className="w-full border p-3 rounded-lg mb-3"
          onChange={(e)=>setName(e.target.value)}
        />

        <input
          placeholder="Email"
          className="w-full border p-3 rounded-lg mb-3"
          onChange={(e)=>setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-3 rounded-lg mb-5"
          onChange={(e)=>setPassword(e.target.value)}
        />

        <button
          onClick={handleSignup}
          className="
            w-full
            bg-green-600
            text-white
            py-3
            rounded-lg
            hover:bg-green-700
          "
        >
          Sign Up
        </button>
<Link href="/login" className="text-blue-600">
  Already have an account? Login
</Link>
      </div>
    </div>
  );
}