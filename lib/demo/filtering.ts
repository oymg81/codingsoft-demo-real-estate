import type {
  DemoProperty,
  PropertyFilterState,
  PropertySortOption,
} from "./types";

export const DEFAULT_FILTERS: PropertyFilterState = {
  q: "",
  city: "",
  zipCode: "",
  propertyType: "",
  minPrice: "",
  maxPrice: "",
  minBeds: "",
  minBaths: "",
  sort: "featured",
  favoritesOnly: false,
};

const VALID_SORT_OPTIONS: readonly PropertySortOption[] = [
  "featured",
  "price-asc",
  "price-desc",
  "sqft-desc",
  "beds-desc",
];

export const CALIFORNIA_CITY_NAMES: readonly string[] = [
  "Anaheim Hills",
  "Brea",
  "Corona",
  "Costa Mesa",
  "Fullerton",
  "Huntington Beach",
  "Irvine",
  "La Mirada",
  "Newport Beach",
  "Yorba Linda",
];

export interface SouthFloridaShowcaseMatch {
  area: string;
  anchorId: string;
}

const SOUTH_FLORIDA_SHOWCASE_ENTRIES: readonly {
  area: string;
  anchorId: string;
  aliases: readonly string[];
}[] = [
  {
    area: "Brickell",
    anchorId: "community-brickell",
    aliases: ["brickell", "brickell, miami", "33131", "33130"],
  },
  {
    area: "Coral Gables",
    anchorId: "community-coral-gables",
    aliases: ["coral gables", "coral gables, fl", "33134", "33146"],
  },
  {
    area: "Aventura",
    anchorId: "community-aventura",
    aliases: ["aventura", "aventura, fl", "33180"],
  },
  {
    area: "Miami Beach",
    anchorId: "community-miami-beach",
    aliases: ["miami beach", "star island", "star island, miami beach", "33139", "33140"],
  },
  {
    area: "South Florida",
    anchorId: "properties",
    aliases: ["miami", "south florida", "florida", "fl"],
  },
];

export function matchSouthFloridaShowcaseArea(
  input: string
): SouthFloridaShowcaseMatch | null {
  const normalized = input.trim().toLowerCase();
  if (!normalized) return null;

  for (const entry of SOUTH_FLORIDA_SHOWCASE_ENTRIES) {
    if (
      entry.aliases.some(
        (alias) =>
          normalized === alias ||
          (alias.length >= 4 && normalized.includes(alias))
      )
    ) {
      return { area: entry.area, anchorId: entry.anchorId };
    }
  }
  return null;
}

export function matchCaliforniaCity(
  input: string,
  validCities: readonly string[] = CALIFORNIA_CITY_NAMES
): string | null {
  const normalized = input.trim().toLowerCase();
  if (!normalized) return null;

  const exact = validCities.find((city) => city.toLowerCase() === normalized);
  return exact ?? null;
}

function parseStrictNonNegativeNumber(value: string): number | null {
  const trimmed = value.trim();
  if (!trimmed) return null;
  if (!/^\d+(\.\d+)?$/.test(trimmed)) return null;
  const parsed = Number(trimmed);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
}

export function isPriceRangeInverted(filters: PropertyFilterState): boolean {
  const minPrice = parseStrictNonNegativeNumber(filters.minPrice);
  const maxPrice = parseStrictNonNegativeNumber(filters.maxPrice);
  return minPrice !== null && maxPrice !== null && minPrice > maxPrice;
}

export function normalizeSortOption(
  value: string | null | undefined
): PropertySortOption {
  if (
    value &&
    (VALID_SORT_OPTIONS as readonly string[]).includes(value)
  ) {
    return value as PropertySortOption;
  }
  return "featured";
}

export function filterAndSortProperties(
  properties: readonly DemoProperty[],
  filters: PropertyFilterState,
  favoriteIds: readonly string[] = []
): DemoProperty[] {
  const query = filters.q.trim().toLowerCase();
  const city = filters.city.trim().toLowerCase();
  const zipCode = filters.zipCode.trim();
  const propertyType = filters.propertyType.trim().toLowerCase();
  const minPrice = parseStrictNonNegativeNumber(filters.minPrice);
  const maxPrice = parseStrictNonNegativeNumber(filters.maxPrice);
  const minBeds = parseStrictNonNegativeNumber(filters.minBeds);
  const minBaths = parseStrictNonNegativeNumber(filters.minBaths);
  const favSet = new Set(favoriteIds);

  if (minPrice !== null && maxPrice !== null && minPrice > maxPrice) {
    return [];
  }

  const filtered = properties.filter((property) => {
    if (filters.favoritesOnly && !favSet.has(property.id)) {
      return false;
    }

    if (city && property.city.toLowerCase() !== city) {
      return false;
    }

    if (zipCode && !property.zipCode.startsWith(zipCode)) {
      return false;
    }

    if (
      propertyType &&
      property.propertyType.toLowerCase() !== propertyType
    ) {
      return false;
    }

    if (minPrice !== null && property.price < minPrice) {
      return false;
    }

    if (maxPrice !== null && property.price > maxPrice) {
      return false;
    }

    if (minBeds !== null && property.bedrooms < minBeds) {
      return false;
    }

    if (minBaths !== null && property.bathrooms < minBaths) {
      return false;
    }

    if (query) {
      const searchable = [
        property.title,
        property.address,
        property.city,
        property.zipCode,
        property.subregion,
        property.propertyType,
        property.description,
        ...property.features,
      ]
        .join(" ")
        .toLowerCase();

      if (!searchable.includes(query)) {
        return false;
      }
    }

    return true;
  });

  const sorted = [...filtered];
  sorted.sort((a, b) => {
    switch (filters.sort) {
      case "price-asc":
        return a.price - b.price || a.title.localeCompare(b.title);
      case "price-desc":
        return b.price - a.price || a.title.localeCompare(b.title);
      case "sqft-desc":
        return b.sqft - a.sqft || b.price - a.price;
      case "beds-desc":
        return b.bedrooms - a.bedrooms || b.price - a.price;
      case "featured":
      default: {
        if (a.featured !== b.featured) {
          return a.featured ? -1 : 1;
        }
        return b.price - a.price;
      }
    }
  });

  return sorted;
}

export function filtersToSearchParams(
  filters: PropertyFilterState
): URLSearchParams {
  const params = new URLSearchParams();

  if (filters.q.trim()) params.set("q", filters.q.trim());
  if (filters.city.trim()) params.set("city", filters.city.trim());
  if (filters.zipCode.trim()) params.set("zip", filters.zipCode.trim());
  if (filters.propertyType.trim()) params.set("type", filters.propertyType.trim());
  if (filters.minPrice.trim()) params.set("minPrice", filters.minPrice.trim());
  if (filters.maxPrice.trim()) params.set("maxPrice", filters.maxPrice.trim());
  if (filters.minBeds.trim()) params.set("beds", filters.minBeds.trim());
  if (filters.minBaths.trim()) params.set("baths", filters.minBaths.trim());
  if (filters.sort && filters.sort !== "featured") {
    params.set("sort", filters.sort);
  }
  if (filters.favoritesOnly) params.set("favorites", "1");

  return params;
}

export function searchParamsToFilters(
  input:
    | URLSearchParams
    | { get(name: string): string | null }
    | Record<string, string | string[] | undefined>,
  options?: { validCities?: readonly string[] }
): PropertyFilterState {
  const getParam = (key: string): string => {
    if ("get" in input && typeof input.get === "function") {
      return input.get(key) ?? "";
    }
    const raw = (input as Record<string, string | string[] | undefined>)[key];
    if (Array.isArray(raw)) return raw[0] ?? "";
    return typeof raw === "string" ? raw : "";
  };

  const sanitizeNumeric = (val: string): string => {
    const parsed = parseStrictNonNegativeNumber(val);
    return parsed !== null ? String(parsed) : "";
  };

  const rawCity = getParam("city").trim();
  const canonicalCity = rawCity
    ? matchCaliforniaCity(rawCity, options?.validCities ?? CALIFORNIA_CITY_NAMES) ??
      rawCity
    : "";

  return {
    q: getParam("q").trim(),
    city: canonicalCity,
    zipCode: getParam("zip").replace(/[^0-9]/g, "").slice(0, 5),
    propertyType: getParam("type").trim(),
    minPrice: sanitizeNumeric(getParam("minPrice")),
    maxPrice: sanitizeNumeric(getParam("maxPrice")),
    minBeds: sanitizeNumeric(getParam("beds")),
    minBaths: sanitizeNumeric(getParam("baths")),
    sort: normalizeSortOption(getParam("sort")),
    favoritesOnly:
      getParam("favorites") === "1" || getParam("favorites") === "true",
  };
}

export function hasActiveFilters(filters: PropertyFilterState): boolean {
  return Boolean(
    filters.q.trim() ||
      filters.city.trim() ||
      filters.zipCode.trim() ||
      filters.propertyType.trim() ||
      filters.minPrice.trim() ||
      filters.maxPrice.trim() ||
      filters.minBeds.trim() ||
      filters.minBaths.trim() ||
      filters.favoritesOnly ||
      filters.sort !== "featured"
  );
}

export function getRelatedProperties(
  current: DemoProperty,
  allProperties: readonly DemoProperty[],
  limit = 3
): DemoProperty[] {
  return allProperties
    .filter((candidate) => candidate.id !== current.id)
    .map((candidate) => {
      let score = 0;
      if (candidate.city === current.city) score += 4;
      if (candidate.subregion === current.subregion) score += 2;
      if (candidate.propertyType === current.propertyType) score += 2;
      const priceDiffRatio =
        Math.abs(candidate.price - current.price) / Math.max(current.price, 1);
      if (priceDiffRatio <= 0.35) score += 1;
      return { candidate, score };
    })
    .sort(
      (a, b) =>
        b.score - a.score ||
        Math.abs(a.candidate.price - current.price) -
          Math.abs(b.candidate.price - current.price)
    )
    .slice(0, limit)
    .map((entry) => entry.candidate);
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatNumber(amount: number): string {
  return new Intl.NumberFormat("en-US").format(amount);
}

export function mapHomepageSearchToDemoQuery(params: {
  location: string;
  propertyType: string;
  priceRange: string;
}): string {
  const query = new URLSearchParams();
  const loc = params.location.trim();

  if (loc) {
    const matchedCity = matchCaliforniaCity(loc);
    if (matchedCity) {
      query.set("city", matchedCity);
    } else if (/^\d{5}$/.test(loc)) {
      query.set("zip", loc);
    } else {
      query.set("q", loc);
    }
  }

  const typeMap: Record<string, string> = {
    "Single Family Home": "Single Family Home",
    "Condo / Apartment": "Condo",
    Townhouse: "Townhouse",
    Waterfront: "Coastal Residence",
    "Investment Property": "Investment Property",
    "Land / Lot": "Land / Lot",
  };
  if (typeMap[params.propertyType]) {
    query.set("type", typeMap[params.propertyType]);
  }

  const priceMap: Record<string, { min?: string; max?: string }> = {
    "Under $500K": { max: "500000" },
    "$500K – $1M": { min: "500000", max: "1000000" },
    "$1M – $2M": { min: "1000000", max: "2000000" },
    "$2M – $5M": { min: "2000000", max: "5000000" },
    "$5M – $10M": { min: "5000000", max: "10000000" },
    "$10M+": { min: "10000000" },
  };
  const range = priceMap[params.priceRange];
  if (range?.min) query.set("minPrice", range.min);
  if (range?.max) query.set("maxPrice", range.max);

  const qs = query.toString();
  return qs ? `/demo/california/properties?${qs}` : "/demo/california/properties";
}

export type HomepageSearchResolution =
  | {
      kind: "florida-showcase";
      matchedArea: string;
      anchorId: string;
    }
  | {
      kind: "california-demo";
      url: string;
    };

export function resolveHomepageSearch(params: {
  location: string;
  propertyType: string;
  priceRange: string;
}): HomepageSearchResolution {
  const floridaMatch = matchSouthFloridaShowcaseArea(params.location);
  if (floridaMatch) {
    return {
      kind: "florida-showcase",
      matchedArea: floridaMatch.area,
      anchorId: floridaMatch.anchorId,
    };
  }

  return {
    kind: "california-demo",
    url: mapHomepageSearchToDemoQuery(params),
  };
}
