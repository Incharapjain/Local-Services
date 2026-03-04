"use client";

import Link from "next/link";
import Image from "next/image";
import { Provider } from "@/types/provider";

export default function ProviderCard({
  provider,
}: {
  provider: Provider;
}) {
  return (
    <div className="
      bg-white rounded-xl shadow-md
      hover:shadow-xl transition overflow-hidden
    ">

     
      <Image
        src={provider.image}
        alt={provider.name}
        width={400}
        height={250}
        className="w-full h-48 object-cover"
      />

      <div className="p-5">

        <h2 className="text-lg font-semibold">
          {provider.name}
        </h2>

        <p className="text-gray-500">
          {provider.category}
        </p>

        <div className="flex justify-between mt-3">
          <span>⭐ {provider.rating}</span>
          <span className="font-bold">
            ₹{provider.price}
          </span>
        </div>

        <Link
          href={`/provider/${provider.id}`}
          className="
            block text-center
            bg-blue-600 text-white
            mt-4 py-2 rounded-lg
            hover:bg-blue-700
          "
        >
          View Profile
        </Link>

      </div>
    </div>
  );
}