"use client";

import { providers } from "@/data/providers";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";

export default function ProviderPage() {

  const params = useParams();
  const id = params.id as string;

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="text-center text-lg font-semibold">
        Loading provider details...
      </div>
    );
  }

  const provider = providers.find(
    (p) => p.id === id
  );

  if (!provider) return <p>Provider not found</p>;

  return (
    <div className="max-w-4xl mx-auto">

      {/* MAIN CARD */}
      <div
        className="
          bg-white
          rounded-2xl
          shadow-lg
          hover:shadow-2xl
          transition
          p-8
        "
      >

        {/* FLEX ROW */}
        <div className="flex items-center justify-between">

          {/* LEFT CONTENT */}
          <div className="max-w-xl">

            <h1 className="text-3xl font-bold mb-4">
              {provider.name}
            </h1>

            <p className="text-gray-600 mb-2">
              <span className="font-semibold">
                Skills:
              </span>{" "}
              {provider.skills.join(", ")}
            </p>

            <p className="mb-2">
              <span className="font-semibold">
                Service Cost:
              </span>{" "}
              ₹{provider.price}
            </p>

            <p className="mb-6 text-yellow-500 font-medium">
              ⭐ {provider.rating} Rating
            </p>

            <Link
              href={`/booking/${provider.id}`}
              className="
                inline-block
                bg-green-600
                text-white
                px-6
                py-3
                rounded-lg
                hover:bg-green-700
                transition
                shadow-md
              "
            >
              Book Service
            </Link>

          </div>

          {/* RIGHT IMAGE */}
         <div className="ml-8 flex justify-center items-center">

  <Image
    src={provider.image}
    alt={provider.name}
    width={200}
    height={200}
    className="
      rounded-lg
      object-contain
      shadow-md
      bg-gray-100
      p-2
    "
  />

</div>

        </div>

      </div>

    </div>
  );
}