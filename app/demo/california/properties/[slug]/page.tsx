import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CALIFORNIA_DEMO_CONFIG } from "@/lib/demo/regions/california/config";
import { DEMO_NOINDEX_ROBOTS } from "@/lib/demo/seo";
import {
  CALIFORNIA_PROPERTIES,
  getCaliforniaPropertyBySlug,
} from "@/lib/demo/regions/california/properties";
import {
  formatCurrency,
  formatNumber,
  getRelatedProperties,
} from "@/lib/demo/filtering";
import PropertyGallery from "@/components/demo/PropertyGallery";
import FavoriteToggleButton from "@/components/demo/FavoriteToggleButton";
import PropertyInquiryPanel from "@/components/demo/PropertyInquiryPanel";
import PropertyCard from "@/components/demo/PropertyCard";

interface PropertyDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return CALIFORNIA_PROPERTIES.map((property) => ({
    slug: property.slug,
  }));
}

export async function generateMetadata({
  params,
}: PropertyDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const property = getCaliforniaPropertyBySlug(slug);

  if (!property) {
    return {
      title: "Demo Listing Not Found",
      robots: DEMO_NOINDEX_ROBOTS,
    };
  }

  return {
    title: `${property.title} — ${property.city}, CA`,
    description: `Fictional demonstration listing in ${property.city}, CA (${property.zipCode}). ${property.bedrooms} beds, ${property.bathrooms} baths, ${formatNumber(property.sqft)} sq ft. Illustrative demo property only.`,
    robots: DEMO_NOINDEX_ROBOTS,
  };
}

export default async function CaliforniaPropertyDetailPage({
  params,
}: PropertyDetailPageProps) {
  const { slug } = await params;
  const property = getCaliforniaPropertyBySlug(slug);

  if (!property) {
    notFound();
  }

  const { basePath, branding } = CALIFORNIA_DEMO_CONFIG;
  const relatedProperties = getRelatedProperties(
    property,
    CALIFORNIA_PROPERTIES,
    3
  );

  return (
    <div className="py-10 lg:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-2 text-xs text-[#544C45]">
            <li>
              <Link
                href={basePath}
                className="hover:text-[#6D4E1B] transition-colors"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link
                href={`${basePath}/properties`}
                className="hover:text-[#6D4E1B] transition-colors"
              >
                Properties
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link
                href={`${basePath}/properties?city=${encodeURIComponent(property.city)}`}
                className="hover:text-[#6D4E1B] transition-colors"
              >
                {property.city}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-[#1F1C1A] font-medium">
              {property.title}
            </li>
          </ol>
        </nav>

        {/* Fictional Listing Notice */}
        <div
          role="note"
          className="mb-6 bg-[#F2EDE4] border border-[#DDD5C7] px-4 py-3 text-xs text-[#3D3732] flex flex-wrap items-center justify-between gap-2"
        >
          <span>
            <strong>Fictional Demo Property:</strong> This sample residence is
            for interactive demonstration only and is not actively offered for
            sale.
          </span>
          <span className="font-semibold uppercase tracking-[0.14em] text-[#6D4E1B]">
            {property.listingStatus}
          </span>
        </div>

        {/* Title & Price Header */}
        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 mb-8 border-b border-[#DDD5C7]">
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#6D4E1B] mb-2">
              {property.propertyType} · {property.subregion}
            </p>
            <h1 className="font-serif text-3xl sm:text-5xl text-[#1F1C1A] mb-2">
              {property.title}
            </h1>
            <p className="text-sm sm:text-base text-[#544C45]">
              {property.address} · {property.city}, {property.state}{" "}
              {property.zipCode}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-4">
            <p className="font-serif text-3xl sm:text-4xl font-semibold text-[#1F1C1A]">
              {formatCurrency(property.price)}
            </p>
            <FavoriteToggleButton
              propertyId={property.id}
              propertyTitle={property.title}
            />
          </div>
        </header>

        {/* Main Content + Sidebar Inquiry */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left 8 Columns: Gallery + Details */}
          <div className="lg:col-span-8 space-y-10">
            <PropertyGallery
              title={property.title}
              images={property.gallery}
            />

            {/* Key Specifications Grid */}
            <section aria-labelledby="specs-heading">
              <h2 id="specs-heading" className="sr-only">
                Property specifications
              </h2>
              <dl className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 bg-white border border-[#DDD5C7] p-5">
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.16em] text-[#544C45]">
                    Bedrooms
                  </dt>
                  <dd className="font-serif text-2xl text-[#1F1C1A] mt-1">
                    {property.bedrooms}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.16em] text-[#544C45]">
                    Bathrooms
                  </dt>
                  <dd className="font-serif text-2xl text-[#1F1C1A] mt-1">
                    {property.bathrooms}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.16em] text-[#544C45]">
                    Living Area
                  </dt>
                  <dd className="font-serif text-2xl text-[#1F1C1A] mt-1">
                    {formatNumber(property.sqft)} sq ft
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.16em] text-[#544C45]">
                    {property.lotSqft ? "Lot Size" : "ZIP Code"}
                  </dt>
                  <dd className="font-serif text-2xl text-[#1F1C1A] mt-1">
                    {property.lotSqft
                      ? `${formatNumber(property.lotSqft)} sq ft`
                      : property.zipCode}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.16em] text-[#544C45]">
                    Year Built
                  </dt>
                  <dd className="font-serif text-2xl text-[#1F1C1A] mt-1">
                    {property.yearBuilt}
                  </dd>
                </div>
              </dl>
            </section>

            {/* Architectural Description */}
            <section aria-labelledby="overview-heading" className="space-y-4">
              <h2
                id="overview-heading"
                className="font-serif text-3xl text-[#1F1C1A]"
              >
                Residence Overview
              </h2>
              <p className="text-base text-[#3D3732] leading-relaxed">
                {property.description}
              </p>
            </section>

            {/* Features & Amenities */}
            <section aria-labelledby="features-heading" className="space-y-4">
              <h2
                id="features-heading"
                className="font-serif text-3xl text-[#1F1C1A]"
              >
                Features &amp; Amenities
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {property.features.map((feature) => (
                  <li
                    key={feature}
                    className="bg-white border border-[#DDD5C7] px-4 py-3 text-sm text-[#1F1C1A] flex items-start gap-2.5"
                  >
                    <span
                      aria-hidden="true"
                      className="text-[#876324] font-bold mt-0.5"
                    >
                      ✦
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Neighborhood Information */}
            <section
              aria-labelledby="neighborhood-heading"
              className="bg-[#F2EDE4] border border-[#DDD5C7] p-6 sm:p-8 space-y-4"
            >
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#6D4E1B]">
                Neighborhood Context · {property.city} ({property.zipCode})
              </p>
              <h2
                id="neighborhood-heading"
                className="font-serif text-3xl text-[#1F1C1A]"
              >
                Living in {property.city}
              </h2>
              <p className="text-sm sm:text-base text-[#3D3732] leading-relaxed">
                {property.neighborhoodSummary}
              </p>
              <ul className="space-y-2 pt-1">
                {property.neighborhoodHighlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="text-sm text-[#1F1C1A] flex items-start gap-2"
                  >
                    <span aria-hidden="true" className="text-[#876324]">
                      •
                    </span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <Link
                  href={`${basePath}/properties?city=${encodeURIComponent(property.city)}`}
                  className="text-xs font-semibold tracking-[0.18em] uppercase text-[#6D4E1B] hover:text-[#1F1C1A] underline underline-offset-4"
                >
                  Explore More Demo Listings in {property.city} →
                </Link>
              </div>
            </section>
          </div>

          {/* Right 4 Columns: Schedule a Tour & Request Information */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <PropertyInquiryPanel
              propertyTitle={property.title}
              propertyCity={property.city}
              branding={branding}
            />
          </div>
        </div>

        {/* Related Properties */}
        <section
          aria-labelledby="related-heading"
          className="mt-16 pt-14 border-t border-[#DDD5C7]"
        >
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#6D4E1B] mb-1">
                Continue Exploring
              </p>
              <h2
                id="related-heading"
                className="font-serif text-3xl sm:text-4xl text-[#1F1C1A]"
              >
                Related Southern California Demo Listings
              </h2>
            </div>
            <Link
              href={`${basePath}/properties`}
              className="text-xs font-semibold tracking-[0.18em] uppercase text-[#6D4E1B] hover:text-[#1F1C1A] underline underline-offset-4"
            >
              All Properties →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {relatedProperties.map((item) => (
              <PropertyCard
                key={item.id}
                property={item}
                basePath={basePath}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
