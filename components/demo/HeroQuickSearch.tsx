"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { PropertyType } from "@/lib/demo/types";

interface HeroQuickSearchProps {
  basePath: string;
  cities: string[];
  propertyTypes: PropertyType[];
}

export default function HeroQuickSearch({
  basePath,
  cities,
  propertyTypes,
}: HeroQuickSearchProps) {
  const router = useRouter();
  const [city, setCity] = useState("");
  const [propertyType, setPropertyType] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [minBeds, setMinBeds] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (city) params.set("city", city);
    if (propertyType) params.set("type", propertyType);
    if (maxPrice) params.set("maxPrice", maxPrice);
    if (minBeds) params.set("beds", minBeds);
    const qs = params.toString();
    router.push(qs ? `${basePath}/properties?${qs}` : `${basePath}/properties`);
  }

  return (
    <search>
      <form
        onSubmit={handleSubmit}
        aria-label="Quick Southern California property search"
        className="bg-[#FAF8F4] border border-[#DDD5C7] shadow-[0_24px_60px_rgba(20,16,14,0.22)] p-4 sm:p-6"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4 items-end">
          <div>
            <label
              htmlFor="quick-city"
              className="block text-[11px] font-semibold tracking-[0.18em] uppercase text-[#544C45] mb-1.5"
            >
              City
            </label>
            <select
              id="quick-city"
              name="city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full min-h-[48px] bg-white border border-[#C9BFAF] text-[#1F1C1A] px-3.5 py-2.5 text-base sm:text-sm focus:border-[#876324]"
            >
              <option value="">All Southern California</option>
              {cities.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="quick-type"
              className="block text-[11px] font-semibold tracking-[0.18em] uppercase text-[#544C45] mb-1.5"
            >
              Property Type
            </label>
            <select
              id="quick-type"
              name="type"
              value={propertyType}
              onChange={(e) => setPropertyType(e.target.value)}
              className="w-full min-h-[48px] bg-white border border-[#C9BFAF] text-[#1F1C1A] px-3.5 py-2.5 text-base sm:text-sm focus:border-[#876324]"
            >
              <option value="">Any Type</option>
              {propertyTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="quick-max-price"
              className="block text-[11px] font-semibold tracking-[0.18em] uppercase text-[#544C45] mb-1.5"
            >
              Max Price
            </label>
            <select
              id="quick-max-price"
              name="maxPrice"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className="w-full min-h-[48px] bg-white border border-[#C9BFAF] text-[#1F1C1A] px-3.5 py-2.5 text-base sm:text-sm focus:border-[#876324]"
            >
              <option value="">No Maximum</option>
              <option value="1250000">Up to $1,250,000</option>
              <option value="1750000">Up to $1,750,000</option>
              <option value="2500000">Up to $2,500,000</option>
              <option value="3500000">Up to $3,500,000</option>
              <option value="5000000">Up to $5,000,000</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="quick-beds"
              className="block text-[11px] font-semibold tracking-[0.18em] uppercase text-[#544C45] mb-1.5"
            >
              Bedrooms
            </label>
            <select
              id="quick-beds"
              name="beds"
              value={minBeds}
              onChange={(e) => setMinBeds(e.target.value)}
              className="w-full min-h-[48px] bg-white border border-[#C9BFAF] text-[#1F1C1A] px-3.5 py-2.5 text-base sm:text-sm focus:border-[#876324]"
            >
              <option value="">Any Beds</option>
              <option value="2">2+ Beds</option>
              <option value="3">3+ Beds</option>
              <option value="4">4+ Beds</option>
              <option value="5">5+ Beds</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full min-h-[48px] bg-[#1F1C1A] hover:bg-[#876324] text-[#FAF8F4] font-semibold text-xs tracking-[0.2em] uppercase px-6 py-3.5 transition-colors duration-200 cursor-pointer"
          >
            Search Demo Homes
          </button>
        </div>
      </form>
    </search>
  );
}
