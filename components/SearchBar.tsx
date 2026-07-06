"use client";

import { useState } from "react";

const propertyTypes = [
  "Any Type",
  "Single Family Home",
  "Condo / Apartment",
  "Townhouse",
  "Waterfront",
  "Investment Property",
  "Land / Lot",
];

const priceRanges = [
  "Any Price",
  "Under $500K",
  "$500K – $1M",
  "$1M – $2M",
  "$2M – $5M",
  "$5M – $10M",
  "$10M+",
];

const CTA_URL =
  "https://www.codingsoft.tech/start-project/?industry=real-estate&source=real-estate-demo";

export default function SearchBar() {
  const [location, setLocation] = useState("");
  const [propertyType, setPropertyType] = useState("Any Type");
  const [priceRange, setPriceRange] = useState("Any Price");

  return (
    <section
      aria-label="Property Search"
      className="relative z-10 bg-[#1F1F1F] border-y border-[#4A4444]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-8">
        {/* Label */}
        <p className="text-xs tracking-[0.25em] uppercase text-[#C8A15A] mb-4 font-medium">
          Find Your Dream Property
        </p>

        {/* Search form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            // TODO: Connect to property search — redirect to CodingSoft contact
            window.open(CTA_URL, "_blank", "noopener,noreferrer");
          }}
          role="search"
          aria-label="Property search form"
          className="flex flex-col lg:flex-row gap-0 border border-[#4A4444] overflow-hidden"
        >
          {/* Location Input */}
          <div className="flex-1 relative">
            <label htmlFor="search-location" className="sr-only">
              City, ZIP or Neighborhood
            </label>
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#C8A15A]">
              <svg
                aria-hidden="true"
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </span>
            <input
              id="search-location"
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="City, ZIP or Neighborhood"
              className="w-full bg-[#2B2626] text-[#F8F8F8] placeholder-[#D6D1CB]/50 pl-11 pr-4 py-5 text-sm border-r border-[#4A4444] focus:outline-none focus:bg-[#343030] transition-colors duration-200"
            />
          </div>

          {/* Property Type */}
          <div className="relative">
            <label htmlFor="search-type" className="sr-only">
              Property Type
            </label>
            <select
              id="search-type"
              value={propertyType}
              onChange={(e) => setPropertyType(e.target.value)}
              className="w-full lg:w-52 bg-[#2B2626] text-[#F8F8F8] px-4 py-5 text-sm border-r border-[#4A4444] focus:outline-none focus:bg-[#343030] transition-colors duration-200 appearance-none cursor-pointer"
            >
              {propertyTypes.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <svg
              aria-hidden="true"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#C8A15A] pointer-events-none"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </div>

          {/* Price Range */}
          <div className="relative">
            <label htmlFor="search-price" className="sr-only">
              Price Range
            </label>
            <select
              id="search-price"
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              className="w-full lg:w-48 bg-[#2B2626] text-[#F8F8F8] px-4 py-5 text-sm border-r border-[#4A4444] focus:outline-none focus:bg-[#343030] transition-colors duration-200 appearance-none cursor-pointer"
            >
              {priceRanges.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
            <svg
              aria-hidden="true"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#C8A15A] pointer-events-none"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </div>

          {/* Search Button */}
          <button
            type="submit"
            id="search-submit"
            className="bg-[#C8A15A] hover:bg-[#E3C78B] text-[#1F1F1F] font-semibold text-sm tracking-widest uppercase px-10 py-5 transition-all duration-200 hover:shadow-[0_0_20px_rgba(200,161,90,0.4)] flex items-center gap-2 justify-center whitespace-nowrap"
          >
            <svg
              aria-hidden="true"
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            Search
          </button>
        </form>

        {/* Quick Links */}
        <div className="flex flex-wrap gap-3 mt-4">
          <span className="text-xs text-[#D6D1CB]/60 tracking-wide self-center">
            Popular:
          </span>
          {["Brickell", "Coral Gables", "Aventura", "Miami Beach"].map(
            (area) => (
              <button
                key={area}
                type="button"
                onClick={() => {
                  setLocation(area);
                  window.open(CTA_URL, "_blank", "noopener,noreferrer");
                }}
                className="text-xs text-[#C8A15A] border border-[#C8A15A]/30 hover:border-[#C8A15A] px-3 py-1 transition-colors duration-200"
              >
                {area}
              </button>
            )
          )}
        </div>
      </div>
    </section>
  );
}
