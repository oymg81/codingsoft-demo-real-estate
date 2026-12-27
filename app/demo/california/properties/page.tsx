import { Suspense } from "react";
import type { Metadata } from "next";
import { CALIFORNIA_DEMO_CONFIG } from "@/lib/demo/regions/california/config";
import PropertySearchExperience from "@/components/demo/PropertySearchExperience";

export const metadata: Metadata = {
  title: "Search Southern California Demo Properties",
  description:
    "Filter fictional Southern California real estate demo listings by city, ZIP code, property type, price, bedrooms, and bathrooms.",
};

function SearchFallback() {
  return (
    <div className="bg-white border border-[#DDD5C7] p-8 text-sm text-[#544C45]">
      Loading interactive property search…
    </div>
  );
}

export default function CaliforniaPropertiesPage() {
  const { properties, cities, propertyTypes, basePath } = CALIFORNIA_DEMO_CONFIG;

  return (
    <div className="py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Page Header */}
        <header className="mb-10 max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[#6D4E1B] mb-2">
            Southern California · Fictional Property Catalog
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#1F1C1A] mb-3">
            Explore Demo Homes
          </h1>
          <p className="text-sm sm:text-base text-[#544C45] leading-relaxed">
            Browse 12 fictional demonstration residences across Orange County,
            Los Angeles County, and the Inland Empire. Filter by city, ZIP code,
            property type, price range, bedrooms, bathrooms, or saved favorites.
          </p>
        </header>

        <Suspense fallback={<SearchFallback />}>
          <PropertySearchExperience
            properties={properties}
            cities={cities}
            propertyTypes={propertyTypes}
            basePath={basePath}
          />
        </Suspense>
      </div>
    </div>
  );
}
