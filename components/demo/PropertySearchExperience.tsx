"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import type {
  DemoProperty,
  PropertyFilterState,
  PropertySortOption,
  PropertyType,
} from "@/lib/demo/types";
import {
  DEFAULT_FILTERS,
  filterAndSortProperties,
  filtersToSearchParams,
  formatCurrency,
  hasActiveFilters,
  isPriceRangeInverted,
  matchSouthFloridaShowcaseArea,
  searchParamsToFilters,
} from "@/lib/demo/filtering";
import { useFavorites } from "./FavoritesProvider";
import PropertyCard from "./PropertyCard";

interface PropertySearchExperienceProps {
  properties: DemoProperty[];
  cities: string[];
  propertyTypes: PropertyType[];
  basePath: string;
}

const PRICE_OPTIONS = [
  { value: "", label: "Any" },
  { value: "750000", label: "$750,000" },
  { value: "1000000", label: "$1,000,000" },
  { value: "1250000", label: "$1,250,000" },
  { value: "1500000", label: "$1,500,000" },
  { value: "2000000", label: "$2,000,000" },
  { value: "2500000", label: "$2,500,000" },
  { value: "3500000", label: "$3,500,000" },
  { value: "5000000", label: "$5,000,000" },
];

const BED_VALUES = ["2", "3", "4", "5"];
const BATH_VALUES = ["2", "3", "4", "5"];

export default function PropertySearchExperience({
  properties,
  cities,
  propertyTypes,
  basePath,
}: PropertySearchExperienceProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { favorites, storageAvailable, hydrated } = useFavorites();

  const searchKey = searchParams.toString();
  const [prevSearchKey, setPrevSearchKey] = useState(searchKey);
  const [filters, setFilters] = useState<PropertyFilterState>(() =>
    searchParamsToFilters(new URLSearchParams(searchKey), {
      validCities: cities,
    })
  );

  // Resync only when URL searchParams actually change (Back/Forward or external Link)
  if (searchKey !== prevSearchKey) {
    setPrevSearchKey(searchKey);
    setFilters(
      searchParamsToFilters(new URLSearchParams(searchKey), {
        validCities: cities,
      })
    );
  }

  const latestFiltersRef = useRef<PropertyFilterState>(filters);
  useEffect(() => {
    latestFiltersRef.current = filters;
  }, [filters]);

  const commitFilters = useCallback(
    (next: PropertyFilterState) => {
      latestFiltersRef.current = next;
      const nextParams = filtersToSearchParams(next);
      const qs = nextParams.toString();
      const target = qs ? `${pathname}?${qs}` : pathname;
      setFilters(next);
      if (typeof window !== "undefined") {
        window.history.replaceState(null, "", target);
      }
    },
    [pathname]
  );

  const updateField = <K extends keyof PropertyFilterState>(
    field: K,
    value: PropertyFilterState[K]
  ) => {
    commitFilters({ ...latestFiltersRef.current, [field]: value });
  };

  const resetFilters = () => {
    commitFilters(DEFAULT_FILTERS);
  };

  const swapPriceRange = () => {
    const current = latestFiltersRef.current;
    commitFilters({
      ...current,
      minPrice: current.maxPrice,
      maxPrice: current.minPrice,
    });
  };

  const results = useMemo(
    () => filterAndSortProperties(properties, filters, favorites),
    [properties, filters, favorites]
  );

  const active = hasActiveFilters(filters);
  const invertedPriceRange = isPriceRangeInverted(filters);
  const outOfRegionFlorida =
    matchSouthFloridaShowcaseArea(filters.q) ??
    matchSouthFloridaShowcaseArea(filters.city);

  const hasCustomCity = Boolean(
    filters.city && !cities.includes(filters.city)
  );
  const hasCustomType = Boolean(
    filters.propertyType &&
      !(propertyTypes as readonly string[]).includes(filters.propertyType)
  );
  const hasCustomMinPrice = Boolean(
    filters.minPrice &&
      !PRICE_OPTIONS.some((opt) => opt.value === filters.minPrice)
  );
  const hasCustomMaxPrice = Boolean(
    filters.maxPrice &&
      !PRICE_OPTIONS.some((opt) => opt.value === filters.maxPrice)
  );
  const hasCustomBeds = Boolean(
    filters.minBeds && !BED_VALUES.includes(filters.minBeds)
  );
  const hasCustomBaths = Boolean(
    filters.minBaths && !BATH_VALUES.includes(filters.minBaths)
  );

  return (
    <div className="space-y-8">
      {/* Interactive Filter Console */}
      <search>
        <form
          onSubmit={(e) => e.preventDefault()}
          aria-label="Filter Southern California demo listings"
          className="bg-white border border-[#DDD5C7] p-5 sm:p-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-[#ECE6DC]">
            <div>
              <h2 className="font-serif text-2xl text-[#1F1C1A]">
                Search &amp; Filter Demo Listings
              </h2>
              <p className="text-xs text-[#544C45] mt-0.5">
                Filters run client-side on fictional demo listings and sync with
                the URL so filtered views can be refreshed or shared.
              </p>
            </div>
            {active && (
              <button
                type="button"
                onClick={resetFilters}
                id="reset-filters-btn"
                className="min-h-[40px] px-4 py-2 border border-[#876324] text-[#6D4E1B] hover:bg-[#876324] hover:text-white text-xs font-semibold tracking-[0.16em] uppercase transition-colors duration-200 cursor-pointer"
              >
                Reset Filters
              </button>
            )}
          </div>

          {/* Primary Search Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            <div>
              <label
                htmlFor="filter-q"
                className="block text-[11px] font-semibold tracking-[0.16em] uppercase text-[#544C45] mb-1.5"
              >
                Keyword or Neighborhood
              </label>
              <input
                id="filter-q"
                name="q"
                type="search"
                value={filters.q}
                onChange={(e) => updateField("q", e.target.value)}
                placeholder="e.g. coastal, pool, Spanish, courtyard"
                autoCorrect="off"
                spellCheck={false}
                className="w-full min-h-[48px] bg-[#FAF8F4] border border-[#C9BFAF] text-[#1F1C1A] placeholder-[#766C63] px-3.5 py-2.5 text-base sm:text-sm focus:bg-white focus:border-[#876324]"
              />
            </div>

            <div>
              <label
                htmlFor="filter-city"
                className="block text-[11px] font-semibold tracking-[0.16em] uppercase text-[#544C45] mb-1.5"
              >
                City
              </label>
              <select
                id="filter-city"
                name="city"
                value={filters.city}
                onChange={(e) => updateField("city", e.target.value)}
                className="w-full min-h-[48px] bg-[#FAF8F4] border border-[#C9BFAF] text-[#1F1C1A] px-3.5 py-2.5 text-base sm:text-sm focus:bg-white focus:border-[#876324]"
              >
                <option value="">All Cities (10)</option>
                {hasCustomCity && (
                  <option value={filters.city}>
                    {filters.city} (Outside catalog)
                  </option>
                )}
                {cities.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="filter-zip"
                className="block text-[11px] font-semibold tracking-[0.16em] uppercase text-[#544C45] mb-1.5"
              >
                ZIP Code
              </label>
              <input
                id="filter-zip"
                name="zip"
                type="text"
                inputMode="numeric"
                maxLength={5}
                value={filters.zipCode}
                onChange={(e) =>
                  updateField(
                    "zipCode",
                    e.target.value.replace(/[^0-9]/g, "").slice(0, 5)
                  )
                }
                placeholder="e.g. 92660"
                className="w-full min-h-[48px] bg-[#FAF8F4] border border-[#C9BFAF] text-[#1F1C1A] placeholder-[#766C63] px-3.5 py-2.5 text-base sm:text-sm focus:bg-white focus:border-[#876324]"
              />
            </div>

            <div>
              <label
                htmlFor="filter-type"
                className="block text-[11px] font-semibold tracking-[0.16em] uppercase text-[#544C45] mb-1.5"
              >
                Property Type
              </label>
              <select
                id="filter-type"
                name="type"
                value={filters.propertyType}
                onChange={(e) => updateField("propertyType", e.target.value)}
                className="w-full min-h-[48px] bg-[#FAF8F4] border border-[#C9BFAF] text-[#1F1C1A] px-3.5 py-2.5 text-base sm:text-sm focus:bg-white focus:border-[#876324]"
              >
                <option value="">All Property Types</option>
                {hasCustomType && (
                  <option value={filters.propertyType}>
                    {filters.propertyType}
                  </option>
                )}
                {propertyTypes.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Secondary Filter Row */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            <div>
              <label
                htmlFor="filter-min-price"
                className="block text-[11px] font-semibold tracking-[0.16em] uppercase text-[#544C45] mb-1.5"
              >
                Min Price
              </label>
              <select
                id="filter-min-price"
                name="minPrice"
                value={filters.minPrice}
                onChange={(e) => updateField("minPrice", e.target.value)}
                className="w-full min-h-[48px] bg-[#FAF8F4] border border-[#C9BFAF] text-[#1F1C1A] px-3 py-2.5 text-base sm:text-sm focus:bg-white focus:border-[#876324]"
              >
                {hasCustomMinPrice && (
                  <option value={filters.minPrice}>
                    Min {formatCurrency(Number(filters.minPrice))}
                  </option>
                )}
                {PRICE_OPTIONS.map((opt) => (
                  <option key={`min-${opt.value}`} value={opt.value}>
                    {opt.value ? `Min ${opt.label}` : "No Minimum"}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="filter-max-price"
                className="block text-[11px] font-semibold tracking-[0.16em] uppercase text-[#544C45] mb-1.5"
              >
                Max Price
              </label>
              <select
                id="filter-max-price"
                name="maxPrice"
                value={filters.maxPrice}
                onChange={(e) => updateField("maxPrice", e.target.value)}
                className="w-full min-h-[48px] bg-[#FAF8F4] border border-[#C9BFAF] text-[#1F1C1A] px-3 py-2.5 text-base sm:text-sm focus:bg-white focus:border-[#876324]"
              >
                {hasCustomMaxPrice && (
                  <option value={filters.maxPrice}>
                    Max {formatCurrency(Number(filters.maxPrice))}
                  </option>
                )}
                {PRICE_OPTIONS.map((opt) => (
                  <option key={`max-${opt.value}`} value={opt.value}>
                    {opt.value ? `Max ${opt.label}` : "No Maximum"}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="filter-beds"
                className="block text-[11px] font-semibold tracking-[0.16em] uppercase text-[#544C45] mb-1.5"
              >
                Bedrooms
              </label>
              <select
                id="filter-beds"
                name="beds"
                value={filters.minBeds}
                onChange={(e) => updateField("minBeds", e.target.value)}
                className="w-full min-h-[48px] bg-[#FAF8F4] border border-[#C9BFAF] text-[#1F1C1A] px-3 py-2.5 text-base sm:text-sm focus:bg-white focus:border-[#876324]"
              >
                <option value="">Any</option>
                {hasCustomBeds && (
                  <option value={filters.minBeds}>
                    {filters.minBeds}+ Beds
                  </option>
                )}
                {BED_VALUES.map((val) => (
                  <option key={`bed-${val}`} value={val}>
                    {val}+ Beds
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="filter-baths"
                className="block text-[11px] font-semibold tracking-[0.16em] uppercase text-[#544C45] mb-1.5"
              >
                Bathrooms
              </label>
              <select
                id="filter-baths"
                name="baths"
                value={filters.minBaths}
                onChange={(e) => updateField("minBaths", e.target.value)}
                className="w-full min-h-[48px] bg-[#FAF8F4] border border-[#C9BFAF] text-[#1F1C1A] px-3 py-2.5 text-base sm:text-sm focus:bg-white focus:border-[#876324]"
              >
                <option value="">Any</option>
                {hasCustomBaths && (
                  <option value={filters.minBaths}>
                    {filters.minBaths}+ Baths
                  </option>
                )}
                {BATH_VALUES.map((val) => (
                  <option key={`bath-${val}`} value={val}>
                    {val}+ Baths
                  </option>
                ))}
              </select>
            </div>

            <div className="col-span-2 md:col-span-2 lg:col-span-1">
              <label
                htmlFor="filter-sort"
                className="block text-[11px] font-semibold tracking-[0.16em] uppercase text-[#544C45] mb-1.5"
              >
                Sort By
              </label>
              <select
                id="filter-sort"
                name="sort"
                value={filters.sort}
                onChange={(e) =>
                  updateField("sort", e.target.value as PropertySortOption)
                }
                className="w-full min-h-[48px] bg-[#FAF8F4] border border-[#C9BFAF] text-[#1F1C1A] px-3 py-2.5 text-base sm:text-sm focus:bg-white focus:border-[#876324]"
              >
                <option value="featured">Featured First</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="sqft-desc">Largest Living Area</option>
                <option value="beds-desc">Most Bedrooms</option>
              </select>
            </div>
          </div>

          {/* Favorites Toggle & Quick City Strip */}
          <div className="mt-5 pt-5 border-t border-[#ECE6DC] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <input
                id="filter-favorites-only"
                type="checkbox"
                checked={filters.favoritesOnly}
                onChange={(e) => updateField("favoritesOnly", e.target.checked)}
                className="w-5 h-5 accent-[#876324] cursor-pointer"
              />
              <label
                htmlFor="filter-favorites-only"
                className="text-sm text-[#1F1C1A] font-medium cursor-pointer"
              >
                Show saved favorites only ({hydrated ? favorites.length : 0})
              </label>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-[#544C45]">Quick cities:</span>
              {["Newport Beach", "Irvine", "Costa Mesa", "Brea", "Yorba Linda"].map(
                (quickCity) => {
                  const selected = filters.city === quickCity;
                  return (
                    <button
                      key={quickCity}
                      type="button"
                      onClick={() =>
                        updateField("city", selected ? "" : quickCity)
                      }
                      aria-pressed={selected}
                      className={`text-xs px-3 py-1.5 border transition-colors duration-200 cursor-pointer ${
                        selected
                          ? "bg-[#1F1C1A] border-[#1F1C1A] text-[#FAF8F4]"
                          : "bg-[#FAF8F4] border-[#DDD5C7] text-[#3D3732] hover:border-[#876324]"
                      }`}
                    >
                      {quickCity}
                    </button>
                  );
                }
              )}
            </div>
          </div>
        </form>
      </search>

      {/* Inverted Price Range Notice */}
      {invertedPriceRange && (
        <div
          role="status"
          aria-live="polite"
          data-testid="invalid-price-range-notice"
          className="bg-[#FDF4F4] border border-[#A62626]/50 px-5 py-4 flex flex-wrap items-center justify-between gap-3 text-sm text-[#6E1A1A]"
        >
          <p>
            <strong>Invalid price range:</strong> Minimum price (
            {formatCurrency(Number(filters.minPrice))}) is higher than maximum
            price ({formatCurrency(Number(filters.maxPrice))}).
          </p>
          <button
            type="button"
            onClick={swapPriceRange}
            className="min-h-[38px] px-4 py-1.5 bg-[#1F1C1A] hover:bg-[#876324] text-[#FAF8F4] text-xs font-semibold tracking-[0.14em] uppercase transition-colors cursor-pointer"
          >
            Swap Min &amp; Max
          </button>
        </div>
      )}

      {/* Storage Unavailable Notice */}
      {hydrated && !storageAvailable && (
        <div
          role="status"
          className="bg-[#F2EDE4] border border-[#C9BFAF] px-4 py-3 text-xs text-[#3D3732]"
        >
          Browser storage is unavailable in this session. Saved favorites will
          remain active while browsing but will reset when the page reloads.
        </div>
      )}

      {/* Results Header & Live Count */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p
          role="status"
          aria-live="polite"
          data-testid="results-count"
          className="text-sm font-medium text-[#1F1C1A]"
        >
          Showing <strong>{results.length}</strong> of{" "}
          <strong>{properties.length}</strong> fictional demo{" "}
          {results.length === 1 ? "property" : "properties"}
          {filters.city ? ` in ${filters.city}` : " across Southern California"}
        </p>

        <p className="text-xs text-[#544C45]">
          Illustrative sample listings only · Not actively for sale
        </p>
      </div>

      {/* Results Grid or Empty State */}
      {results.length === 0 ? (
        <div
          data-testid="empty-results-state"
          className="bg-white border border-[#DDD5C7] p-10 sm:p-14 text-center max-w-2xl mx-auto"
        >
          <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#6D4E1B] mb-2">
            {outOfRegionFlorida
              ? "Location Outside Southern California Demo"
              : "No Matching Demo Listings"}
          </p>
          <h3 className="font-serif text-3xl text-[#1F1C1A] mb-3">
            {outOfRegionFlorida
              ? `${outOfRegionFlorida.area} is not in this Southern California catalog`
              : "No properties match your current filters"}
          </h3>
          <p className="text-sm text-[#544C45] leading-relaxed mb-7 max-w-md mx-auto">
            {outOfRegionFlorida
              ? "This interactive demo catalog features fictional homes across Orange County, Los Angeles County, and the Inland Empire. South Florida highlights are showcased on the CodingSoft overview homepage."
              : invertedPriceRange
                ? "Your minimum price is higher than your maximum price. Swap the price range or reset filters to browse all 12 Southern California demo properties."
                : filters.favoritesOnly && favorites.length === 0
                  ? "You haven't saved any favorite demo properties yet. Tap the heart icon on any listing to save it for comparison."
                  : "Try widening your price range, clearing the ZIP code or city filter, or resetting all filters to view all 12 Southern California demo properties."}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={resetFilters}
              className="min-h-[48px] bg-[#1F1C1A] hover:bg-[#876324] text-[#FAF8F4] text-xs font-semibold tracking-[0.2em] uppercase px-8 py-3.5 transition-colors duration-200 cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        </div>
      ) : (
        <div
          data-testid="properties-grid"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
        >
          {results.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              basePath={basePath}
            />
          ))}
        </div>
      )}
    </div>
  );
}
