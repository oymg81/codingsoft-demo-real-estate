export type PropertyType =
  | "Single Family Home"
  | "Townhouse"
  | "Condo"
  | "Coastal Residence"
  | "Hillside Estate";

export type ListingStatus =
  | "Demo — Featured Showcase"
  | "Demo — Active Showcase"
  | "Demo — New Showcase"
  | "Demo — Open House Sample";

export type CaliforniaSubregion =
  | "Orange County"
  | "Los Angeles County"
  | "Inland Empire";

export type PropertySortOption =
  | "featured"
  | "price-asc"
  | "price-desc"
  | "sqft-desc"
  | "beds-desc";

export interface PropertyImage {
  src: string;
  alt: string;
  caption: string;
}

export interface DemoProperty {
  id: string;
  slug: string;
  title: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  subregion: CaliforniaSubregion;
  price: number;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  lotSqft?: number;
  yearBuilt: number;
  propertyType: PropertyType;
  listingStatus: ListingStatus;
  description: string;
  features: string[];
  neighborhoodSummary: string;
  neighborhoodHighlights: string[];
  gallery: PropertyImage[];
  featured: boolean;
  isDemo: true;
}

export interface DemoCommunity {
  id: string;
  slug: string;
  name: string;
  region: CaliforniaSubregion;
  zipCodes: string[];
  tagline: string;
  description: string;
  architecturalStyle: string;
  lifestyleHighlights: string[];
  image: string;
  imageAlt: string;
}

export interface PropertyFilterState {
  q: string;
  city: string;
  zipCode: string;
  propertyType: string;
  minPrice: string;
  maxPrice: string;
  minBeds: string;
  minBaths: string;
  sort: PropertySortOption;
  favoritesOnly: boolean;
}

export interface DemoNavItem {
  label: string;
  href: string;
}

export interface DemoBrandingConfig {
  brandName: string;
  brandTagline: string;
  regionLabel: string;
  serviceAreas: string[];
  demoBannerText: string;
  commercialCtaLabel: string;
  commercialCtaUrl: string;
  fictionalNotice: string;
  demoPhone: string;
  demoEmail: string;
  demoOfficeAddress: string;
  storageKey: string;
}

export interface RegionHeroConfig {
  eyebrow: string;
  headline: string;
  supportingCopy: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  imageSrc: string;
  imageAlt: string;
}

export interface RegionDemoConfig {
  regionSlug: string;
  basePath: string;
  branding: DemoBrandingConfig;
  hero: RegionHeroConfig;
  navigation: DemoNavItem[];
  cities: string[];
  propertyTypes: PropertyType[];
  properties: DemoProperty[];
  communities: DemoCommunity[];
}

export interface SellerValuationInput {
  propertyAddress: string;
  propertyType: string;
  bedrooms: string;
  bathrooms: string;
  sellingTimeline: string;
  name: string;
  email: string;
  phone: string;
}

export interface BuyerConsultationInput {
  preferredCities: string[];
  budgetRange: string;
  bedrooms: string;
  bathrooms: string;
  propertyType: string;
  purchaseTimeline: string;
  name: string;
  email: string;
  phone: string;
  notes: string;
}

export interface PropertyInquiryInput {
  mode: "tour" | "info";
  name: string;
  email: string;
  phone: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
}

export interface GeneralContactInput {
  name: string;
  email: string;
  phone: string;
  inquiryTopic: string;
  message: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}
