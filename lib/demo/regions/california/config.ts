import type { PropertyType, RegionDemoConfig } from "../../types";
import { CALIFORNIA_COMMUNITIES } from "./communities";
import { CALIFORNIA_PROPERTIES } from "./properties";

export const CODINGSOFT_COMMERCIAL_URL =
  "https://www.codingsoft.tech/start-project/?industry=real-estate&source=california-realtor-demo";

export const CALIFORNIA_CITIES: string[] = [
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

export const CALIFORNIA_PROPERTY_TYPES: PropertyType[] = [
  "Single Family Home",
  "Coastal Residence",
  "Hillside Estate",
  "Townhouse",
  "Condo",
];

export const CALIFORNIA_DEMO_CONFIG: RegionDemoConfig = {
  regionSlug: "california",
  basePath: "/demo/california",
  branding: {
    brandName: "Pacific Crest Realty",
    brandTagline: "Southern California Residential Advisory · Fictional Demo Brand",
    regionLabel: "Southern California",
    serviceAreas: ["Orange County", "Los Angeles", "Inland Empire"],
    demoBannerText: "Interactive Real Estate Demo by CodingSoft Technology",
    commercialCtaLabel: "Get a Website Like This",
    commercialCtaUrl: CODINGSOFT_COMMERCIAL_URL,
    fictionalNotice:
      "Fictional demonstration website built by CodingSoft Technology. Pacific Crest Realty is a fictional brand, all listings are illustrative demo properties not actively for sale, and no personal information is transmitted or stored.",
    demoPhone: "(949) 555-0148 (Demo)",
    demoEmail: "demo@pacificcrest-example.invalid",
    demoOfficeAddress: "400 Coastal Vista Plaza, Demo Suite — Newport Beach, CA (Fictional)",
    storageKey: "codingsoft:demo:california:favorites:v1",
  },
  hero: {
    eyebrow: "Fictional Realtor Experience · Southern California Demo",
    headline: "Find Your Dream Home in Southern California",
    supportingCopy:
      "Personalized real estate guidance for buyers and sellers throughout Orange County, Los Angeles and the Inland Empire.",
    primaryCtaLabel: "Explore Homes",
    primaryCtaHref: "/demo/california/properties",
    secondaryCtaLabel: "What's My Home Worth?",
    secondaryCtaHref: "/demo/california/sell",
    imageSrc: "/images/demo/california/hero-socal-coast.jpg",
    imageAlt:
      "Luxury Southern California coastal modern residence overlooking the Pacific Ocean at golden hour",
  },
  navigation: [
    { label: "Home", href: "/demo/california" },
    { label: "Properties", href: "/demo/california/properties" },
    { label: "Buy", href: "/demo/california/buy" },
    { label: "Sell", href: "/demo/california/sell" },
    { label: "Communities", href: "/demo/california/communities" },
    { label: "About", href: "/demo/california/about" },
    { label: "Contact", href: "/demo/california/contact" },
  ],
  cities: CALIFORNIA_CITIES,
  propertyTypes: CALIFORNIA_PROPERTY_TYPES,
  properties: CALIFORNIA_PROPERTIES,
  communities: CALIFORNIA_COMMUNITIES,
};
