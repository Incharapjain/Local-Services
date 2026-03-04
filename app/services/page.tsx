"use client";

import { useState } from "react";
import { providers } from "@/data/providers";
import ProviderCard from "@/components/ProviderCard";
import SearchBar from "@/components/SearchBar";

export default function Services() {

  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");

  let filteredProviders = providers;

  if (category) {
    filteredProviders = filteredProviders.filter(
      (p) =>
        p.category.toLowerCase() ===
        category.toLowerCase()
    );
  }

  if (search) {
    filteredProviders = filteredProviders.filter(
      (p) =>
        p.name
          .toLowerCase()
          .includes(search.toLowerCase())
    );
  }

  return (
    <div className="bg-gray-100 min-h-screen p-4 md:p-8 space-y-8">

      <div>
        <h1 className="text-4xl font-bold text-gray-800">
          Discover Services
        </h1>

        <p className="text-gray-500 mt-2">
          Find trusted professionals near you
        </p>
      </div>

    
      <div
        className="
          bg-white/80
          backdrop-blur-md
          p-6
          rounded-2xl
          shadow-md
          border border-gray-200
        "
      >
        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <select
          value={category}
          onChange={(e) =>
            setCategory(e.target.value)
          }
          className="
            w-full
            mt-4
            p-3
            rounded-lg
            border
            bg-gray-50
            focus:outline-none
            focus:ring-2
            focus:ring-indigo-400
          "
        >
          <option value="">All Categories</option>
          <option value="Electrician">Electrician</option>
          <option value="Plumber">Plumber</option>
          <option value="Beautician">Beautician</option>
        </select>
      </div>

      <div
        className="
          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-3
          gap-8
        "
      >
        {filteredProviders.length > 0 ? (
          filteredProviders.map((provider) => (
            <ProviderCard
              key={provider.id}
              provider={provider}
            />
          ))
        ) : (
          <div className="col-span-full text-center text-gray-500">
            No providers found 🔍
          </div>
        )}
      </div>

    </div>
  );
}