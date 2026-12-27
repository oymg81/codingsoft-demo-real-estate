import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CALIFORNIA_DEMO_CONFIG } from "@/lib/demo/regions/california/config";
import HeroQuickSearch from "@/components/demo/HeroQuickSearch";
import PropertyCard from "@/components/demo/PropertyCard";

export const metadata: Metadata = {
  title: "Find Your Dream Home in Southern California",
  description:
    "Interactive Southern California realtor demonstration featuring fictional homes across Orange County, Los Angeles, and the Inland Empire.",
};

export default function CaliforniaDemoHomePage() {
  const { hero, properties, communities, cities, propertyTypes, basePath } =
    CALIFORNIA_DEMO_CONFIG;

  const featuredProperties = properties.filter((p) => p.featured).slice(0, 6);
  const highlightedCommunities = communities.slice(0, 6);

  return (
    <div>
      {/* ── Hero Section ── */}
      <section
        aria-labelledby="ca-hero-heading"
        className="relative bg-[#1B1817] text-[#FAF8F4] overflow-hidden"
      >
        <div className="relative min-h-[600px] lg:min-h-[680px] flex items-center">
          <Image
            src={hero.imageSrc}
            alt={hero.imageAlt}
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            className="object-cover"
          />

          {/* Refined editorial scrim for crisp WCAG AA legibility */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#161312]/88 via-[#161312]/65 to-[#161312]/35"
          />

          <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-10 py-20 lg:py-28">
            <div className="max-w-2xl">
              <p className="inline-block text-[11px] font-semibold tracking-[0.26em] uppercase text-[#E3C78B] border border-[#C8A15A]/50 bg-[#1B1817]/60 px-3.5 py-1.5 mb-6">
                {hero.eyebrow}
              </p>

              <h1
                id="ca-hero-heading"
                className="font-serif text-[#FAF8F4] font-normal leading-[1.08] mb-5"
                style={{ fontSize: "clamp(2.5rem, 5.2vw, 4.5rem)" }}
              >
                {hero.headline}
              </h1>

              <p className="text-base sm:text-lg text-[#ECE6DC] leading-relaxed mb-9 max-w-xl">
                {hero.supportingCopy}
              </p>

              <div className="flex flex-col sm:flex-row gap-3.5">
                <Link
                  href={hero.primaryCtaHref}
                  id="ca-hero-explore-cta"
                  className="inline-flex items-center justify-center gap-2.5 min-h-[52px] bg-[#C8A15A] hover:bg-[#E3C78B] text-[#1F1C1A] font-semibold text-xs tracking-[0.2em] uppercase px-8 py-4 transition-colors duration-200"
                >
                  {hero.primaryCtaLabel}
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
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </Link>

                <Link
                  href={hero.secondaryCtaHref}
                  id="ca-hero-sell-cta"
                  className="inline-flex items-center justify-center min-h-[52px] border border-[#FAF8F4]/70 hover:border-[#E3C78B] bg-[#1B1817]/50 hover:bg-[#1B1817]/80 text-[#FAF8F4] hover:text-[#E3C78B] font-semibold text-xs tracking-[0.2em] uppercase px-8 py-4 transition-colors duration-200"
                >
                  {hero.secondaryCtaLabel}
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Overlapping Quick Search */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 -mt-12 pb-12">
          <HeroQuickSearch
            basePath={basePath}
            cities={cities}
            propertyTypes={propertyTypes}
          />
        </div>
      </section>

      {/* ── Featured Demo Properties ── */}
      <section
        aria-labelledby="ca-featured-heading"
        className="py-16 lg:py-24 bg-[#FAF8F4]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[#6D4E1B] mb-2">
                Curated Sample Collection · Fictional Demo Data
              </p>
              <h2
                id="ca-featured-heading"
                className="font-serif text-3xl sm:text-5xl text-[#1F1C1A]"
              >
                Featured Southern California Residences
              </h2>
            </div>
            <Link
              href={`${basePath}/properties`}
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-[#6D4E1B] hover:text-[#1F1C1A] border-b border-[#876324] pb-1.5 self-start md:self-auto transition-colors duration-200"
            >
              Browse All {properties.length} Demo Homes
              <svg
                aria-hidden="true"
                className="w-3.5 h-3.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {featuredProperties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                basePath={basePath}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── Buyer & Seller Pathways ── */}
      <section
        aria-labelledby="ca-pathways-heading"
        className="py-16 lg:py-24 bg-[#F2EDE4] border-y border-[#DDD5C7]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[#6D4E1B] mb-2">
              Tailored Client Journeys
            </p>
            <h2
              id="ca-pathways-heading"
              className="font-serif text-3xl sm:text-5xl text-[#1F1C1A] mb-3"
            >
              Designed for Buyers &amp; Sellers
            </h2>
            <p className="text-sm sm:text-base text-[#544C45] leading-relaxed">
              Experience how a modern Southern California realtor website guides
              prospective buyers and homeowners through dedicated consultation
              workflows.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Buyer Card */}
            <article className="bg-white border border-[#DDD5C7] p-8 sm:p-10 flex flex-col">
              <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#6D4E1B] mb-2">
                For Home Buyers
              </p>
              <h3 className="font-serif text-3xl text-[#1F1C1A] mb-3">
                Curated Search &amp; Buyer Advisory
              </h3>
              <p className="text-sm text-[#544C45] leading-relaxed mb-6">
                Filter fictional listings by city, ZIP code, architectural
                style, and budget, save favorites locally, or complete the
                interactive buyer consultation form to preview lead intake.
              </p>
              <ul className="space-y-2 text-sm text-[#3D3732] mb-8">
                <li>• Multi-city search across OC, LA &amp; Inland Empire</li>
                <li>• URL-synced filters and local favorites shortlist</li>
                <li>• Structured buyer preferences &amp; timeline intake</li>
              </ul>
              <div className="mt-auto flex flex-wrap gap-3">
                <Link
                  href={`${basePath}/buy`}
                  className="inline-flex items-center justify-center min-h-[48px] bg-[#1F1C1A] hover:bg-[#876324] text-[#FAF8F4] text-xs font-semibold tracking-[0.18em] uppercase px-7 py-3.5 transition-colors duration-200"
                >
                  Buyer Consultation
                </Link>
                <Link
                  href={`${basePath}/properties`}
                  className="inline-flex items-center justify-center min-h-[48px] border border-[#C9BFAF] hover:border-[#876324] text-[#1F1C1A] text-xs font-semibold tracking-[0.18em] uppercase px-6 py-3.5 transition-colors duration-200"
                >
                  Filter Listings
                </Link>
              </div>
            </article>

            {/* Seller Card */}
            <article className="bg-[#1F1C1A] text-[#FAF8F4] border border-[#3E3734] p-8 sm:p-10 flex flex-col">
              <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#E3C78B] mb-2">
                For Homeowners
              </p>
              <h3 className="font-serif text-3xl text-[#FAF8F4] mb-3">
                What&apos;s Your Home Worth?
              </h3>
              <p className="text-sm text-[#D6D1CB] leading-relaxed mb-6">
                Preview a transparent seller valuation request flow. Instead of
                fabricating automated numbers, the experience explains how a
                local advisor prepares a personalized Comparative Market
                Analysis.
              </p>
              <ul className="space-y-2 text-sm text-[#ECE6DC] mb-8">
                <li>• Honest, advisor-led market analysis positioning</li>
                <li>• Property details &amp; selling timeline capture</li>
                <li>• Editorial showcase built for luxury home marketing</li>
              </ul>
              <div className="mt-auto">
                <Link
                  href={`${basePath}/sell`}
                  className="inline-flex items-center justify-center min-h-[48px] bg-[#C8A15A] hover:bg-[#E3C78B] text-[#1F1C1A] text-xs font-semibold tracking-[0.18em] uppercase px-7 py-3.5 transition-colors duration-200"
                >
                  Request Demo Analysis
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ── Communities Preview ── */}
      <section
        aria-labelledby="ca-communities-heading"
        className="py-16 lg:py-24 bg-[#FAF8F4]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[#6D4E1B] mb-2">
                Orange County · Los Angeles · Inland Empire
              </p>
              <h2
                id="ca-communities-heading"
                className="font-serif text-3xl sm:text-5xl text-[#1F1C1A]"
              >
                Explore Southern California Communities
              </h2>
            </div>
            <Link
              href={`${basePath}/communities`}
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-[#6D4E1B] hover:text-[#1F1C1A] border-b border-[#876324] pb-1.5 self-start md:self-auto transition-colors duration-200"
            >
              View All 10 Communities
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {highlightedCommunities.map((community) => {
              const count = properties.filter(
                (p) => p.city === community.name
              ).length;
              return (
                <Link
                  key={community.id}
                  href={`${basePath}/properties?city=${encodeURIComponent(community.name)}`}
                  className="group relative aspect-[16/11] overflow-hidden border border-[#DDD5C7] bg-[#1F1C1A] block"
                >
                  <Image
                    src={community.image}
                    alt={community.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#161312]/90 via-[#161312]/30 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#E3C78B] mb-1">
                      {community.region} · {count} Demo{" "}
                      {count === 1 ? "Listing" : "Listings"}
                    </p>
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#FAF8F4] mb-1">
                      {community.name}
                    </h3>
                    <p className="text-xs text-[#ECE6DC]">
                      {community.tagline}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Fictional Brand & Demo Transparency Strip ── */}
      <section
        aria-labelledby="ca-transparency-heading"
        className="py-14 bg-[#F2EDE4] border-t border-[#DDD5C7]"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 text-center">
          <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[#6D4E1B] mb-2">
            About This Interactive Prototype
          </p>
          <h2
            id="ca-transparency-heading"
            className="font-serif text-2xl sm:text-3xl text-[#1F1C1A] mb-3"
          >
            Built to Demonstrate Real Client Interactions
          </h2>
          <p className="text-sm text-[#544C45] leading-relaxed mb-6">
            Pacific Crest Realty is a fictional Southern California brand created
            by CodingSoft Technology. All property listings, addresses, and
            prices are illustrative demonstration data and are not actively for
            sale. Every form operates locally in demo mode without transmitting
            or storing personal information.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href={`${basePath}/about`}
              className="text-xs font-semibold tracking-[0.18em] uppercase text-[#6D4E1B] hover:text-[#1F1C1A] underline underline-offset-4"
            >
              About the Fictional Brand
            </Link>
            <Link
              href={`${basePath}/contact`}
              className="text-xs font-semibold tracking-[0.18em] uppercase text-[#6D4E1B] hover:text-[#1F1C1A] underline underline-offset-4"
            >
              Try Demo Contact Form
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
