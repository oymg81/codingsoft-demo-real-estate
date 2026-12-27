"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { resolveHomepageSearch } from "@/lib/demo/filtering";

const CTA_URL =
  "https://www.codingsoft.tech/start-project/?industry=real-estate&source=real-estate-demo";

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

const SOUTH_FLORIDA_CHIPS = [
  { label: "Brickell", anchorId: "community-brickell" },
  { label: "Coral Gables", anchorId: "community-coral-gables" },
  { label: "Aventura", anchorId: "community-aventura" },
  { label: "Miami Beach", anchorId: "community-miami-beach" },
];

const CALIFORNIA_DEMO_CHIPS = [
  "Newport Beach",
  "Irvine",
  "Costa Mesa",
  "Brea",
];

interface FloridaNoticeState {
  area: string;
  anchorId: string;
}

export default function SearchBar() {
  const router = useRouter();
  const [location, setLocation] = useState("");
  const [propertyType, setPropertyType] = useState("Any Type");
  const [priceRange, setPriceRange] = useState("Any Price");
  const [floridaNotice, setFloridaNotice] = useState<FloridaNoticeState | null>(
    null
  );

  function handleSearchSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const resolution = resolveHomepageSearch({
      location,
      propertyType,
      priceRange,
    });

    if (resolution.kind === "florida-showcase") {
      setFloridaNotice({
        area: resolution.matchedArea,
        anchorId: resolution.anchorId,
      });
      return;
    }

    setFloridaNotice(null);
    router.push(resolution.url);
  }

  function handleFloridaChipClick(chip: { label: string; anchorId: string }) {
    setLocation(chip.label);
    setFloridaNotice({ area: chip.label, anchorId: chip.anchorId });
  }

  return (
    <section
      aria-label="Property Search"
      className="relative z-10 bg-[#1F1F1F] border-y border-[#4A4444]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-8">
        {/* Label */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
          <p className="text-xs tracking-[0.25em] uppercase text-[#C8A15A] font-medium">
            Interactive Demo Search · Southern California Catalog
          </p>
          <Link
            href="/demo/california/properties"
            className="text-xs text-[#D6D1CB] hover:text-[#C8A15A] underline underline-offset-4 transition-colors duration-200"
          >
            Open full Southern California property search →
          </Link>
        </div>

        {/* Search form */}
        <search>
          <form
            onSubmit={handleSearchSubmit}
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
                name="location"
                type="search"
                value={location}
                onChange={(e) => {
                  setLocation(e.target.value);
                  if (floridaNotice) setFloridaNotice(null);
                }}
                placeholder="Search California demo cities or ZIP (e.g. Newport Beach, Irvine, Brea, 92660)"
                className="w-full bg-[#2B2626] text-[#F8F8F8] placeholder-[#D6D1CB]/60 pl-11 pr-4 py-5 text-base lg:text-sm border-b lg:border-b-0 lg:border-r border-[#4A4444] focus:outline-none focus:bg-[#343030] transition-colors duration-200"
              />
            </div>

            {/* Property Type */}
            <div className="relative">
              <label htmlFor="search-type" className="sr-only">
                Property Type
              </label>
              <select
                id="search-type"
                name="propertyType"
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value)}
                className="w-full lg:w-52 bg-[#2B2626] text-[#F8F8F8] px-4 py-5 text-base lg:text-sm border-b lg:border-b-0 lg:border-r border-[#4A4444] focus:outline-none focus:bg-[#343030] transition-colors duration-200 appearance-none cursor-pointer"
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
                name="priceRange"
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value)}
                className="w-full lg:w-48 bg-[#2B2626] text-[#F8F8F8] px-4 py-5 text-base lg:text-sm border-b lg:border-b-0 lg:border-r border-[#4A4444] focus:outline-none focus:bg-[#343030] transition-colors duration-200 appearance-none cursor-pointer"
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
              className="bg-[#C8A15A] hover:bg-[#E3C78B] text-[#1F1F1F] font-semibold text-sm tracking-widest uppercase px-10 py-5 transition-all duration-200 hover:shadow-[0_0_20px_rgba(200,161,90,0.4)] flex items-center gap-2 justify-center whitespace-nowrap cursor-pointer"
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
        </search>

        {/* Contextual South Florida Showcase Feedback */}
        {floridaNotice && (
          <div
            role="status"
            aria-live="polite"
            data-testid="florida-search-notice"
            className="mt-4 bg-[#2B2626] border border-[#C8A15A]/60 px-5 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
          >
            <div className="space-y-1">
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#E3C78B]">
                South Florida Visual Showcase · {floridaNotice.area}
              </p>
              <p className="text-sm text-[#F8F8F8] leading-relaxed">
                <strong>{floridaNotice.area}</strong> is part of the South
                Florida visual showcase on this landing page rather than the
                Southern California interactive MLS catalog. Jump to the South
                Florida showcase below or test live filtering in California.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href={`#${floridaNotice.anchorId}`}
                onClick={() => setFloridaNotice(null)}
                className="inline-flex items-center justify-center min-h-[40px] bg-[#C8A15A] hover:bg-[#E3C78B] text-[#1F1F1F] text-xs font-semibold tracking-wider uppercase px-4 py-2 transition-colors"
              >
                View {floridaNotice.area} Below
              </a>
              <Link
                href="/demo/california/properties"
                className="inline-flex items-center justify-center min-h-[40px] border border-[#C8A15A] text-[#E3C78B] hover:bg-[#C8A15A]/15 text-xs font-semibold tracking-wider uppercase px-4 py-2 transition-colors"
              >
                Explore California Live Demo
              </Link>
              <a
                href={CTA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center min-h-[40px] border border-[#4A4444] hover:border-[#C8A15A] text-[#D6D1CB] hover:text-[#E3C78B] text-xs font-medium tracking-wider uppercase px-4 py-2 transition-colors"
              >
                Request Florida IDX Site
              </a>
            </div>
          </div>
        )}

        {/* Quick Links */}
        <div className="flex flex-wrap items-center gap-3 mt-4">
          <span className="text-xs text-[#D6D1CB]/80 tracking-wide">
            South Florida Showcase (Visual):
          </span>
          {SOUTH_FLORIDA_CHIPS.map((area) => (
            <button
              key={area.label}
              type="button"
              onClick={() => handleFloridaChipClick(area)}
              className="text-xs text-[#D6D1CB] border border-[#4A4444] hover:border-[#C8A15A] hover:text-[#C8A15A] px-3 py-1.5 transition-colors duration-200 cursor-pointer"
            >
              {area.label}
            </button>
          ))}
          <span className="text-xs text-[#D6D1CB]/80 tracking-wide sm:ml-2">
            California Live Demo (Interactive):
          </span>
          {CALIFORNIA_DEMO_CHIPS.map((city) => (
            <Link
              key={city}
              href={`/demo/california/properties?city=${encodeURIComponent(city)}`}
              className="text-xs text-[#C8A15A] border border-[#C8A15A]/40 hover:border-[#C8A15A] hover:bg-[#C8A15A]/10 px-3 py-1.5 transition-colors duration-200"
            >
              {city}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
