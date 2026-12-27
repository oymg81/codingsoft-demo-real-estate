import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CALIFORNIA_DEMO_CONFIG } from "@/lib/demo/regions/california/config";

export const metadata: Metadata = {
  title: "About Pacific Crest Realty (Fictional Brand)",
  description:
    "About the fictional Southern California real estate demonstration brand created by CodingSoft Technology.",
};

const CAPABILITIES = [
  {
    title: "Client-First Property Discovery",
    description:
      "Fast client-side or IDX-connected property search with URL-preserved filters, neighborhood entry points, and local favorites.",
  },
  {
    title: "Dedicated Buyer & Seller Funnels",
    description:
      "Purpose-built consultation forms for prospective buyers and homeowners seeking a Comparative Market Analysis.",
  },
  {
    title: "Editorial Architectural Presentation",
    description:
      "Generous whitespace, serif editorial typography, warm natural palettes, and responsive galleries engineered for mobile and desktop.",
  },
  {
    title: "Clean, Extensible Architecture",
    description:
      "Modular regional configuration separating branding, property datasets, filtering logic, and reusable components.",
  },
];

export default function CaliforniaAboutPage() {
  const { branding, basePath } = CALIFORNIA_DEMO_CONFIG;

  return (
    <div className="py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-14">
        {/* Intro Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[#6D4E1B]">
              About the Fictional Demo Brand
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl text-[#1F1C1A]">
              {branding.brandName}
            </h1>
            <p className="text-base text-[#3D3732] leading-relaxed">
              <strong>{branding.brandName}</strong> is an original fictional
              Southern California real estate brand created by{" "}
              <strong>CodingSoft Technology</strong> to help realtors, brokers,
              and residential advisory teams experience how their future clients
              would interact with a bespoke digital presence.
            </p>
            <p className="text-sm text-[#544C45] leading-relaxed">
              In keeping with strict demonstration integrity, this showcase
              intentionally excludes real agent identities, brokerage licenses,
              fabricated transaction totals, invented awards, or synthetic
              client reviews. When built for your real estate business, this
              page showcases your verified biography, brokerage credentials,
              local market focus, and authentic client stories.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href={`${basePath}/properties`}
                className="inline-flex items-center justify-center min-h-[48px] bg-[#1F1C1A] hover:bg-[#876324] text-[#FAF8F4] text-xs font-semibold tracking-[0.18em] uppercase px-7 py-3.5 transition-colors"
              >
                Explore Demo Listings
              </Link>
              <a
                href={branding.commercialCtaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center min-h-[48px] border border-[#876324] text-[#6D4E1B] hover:bg-[#876324] hover:text-white text-xs font-semibold tracking-[0.18em] uppercase px-7 py-3.5 transition-colors"
              >
                {branding.commercialCtaLabel}
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] border border-[#DDD5C7] bg-[#ECE6DC] overflow-hidden">
              <Image
                src="/images/demo/california/irvine-courtyard.jpg"
                alt="Southern California courtyard architecture bathed in warm golden afternoon light"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <p className="text-xs text-[#544C45] mt-2">
              Illustrative Southern California architectural photography for
              demo showcase purposes.
            </p>
          </div>
        </section>

        {/* Regional Coverage */}
        <section
          aria-labelledby="about-coverage-heading"
          className="bg-[#F2EDE4] border border-[#DDD5C7] p-8 sm:p-10"
        >
          <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#6D4E1B] mb-2">
            Demonstration Coverage
          </p>
          <h2
            id="about-coverage-heading"
            className="font-serif text-3xl text-[#1F1C1A] mb-4"
          >
            Orange County, Los Angeles &amp; the Inland Empire
          </h2>
          <p className="text-sm sm:text-base text-[#544C45] leading-relaxed max-w-3xl mb-6">
            This regional prototype highlights 10 distinct Southern California
            communities — from coastal enclaves in Newport Beach, Costa Mesa,
            and Huntington Beach to hillside and foothill neighborhoods in
            Irvine, Yorba Linda, Anaheim Hills, Fullerton, Brea, La Mirada, and
            Corona.
          </p>
          <Link
            href={`${basePath}/communities`}
            className="text-xs font-semibold tracking-[0.18em] uppercase text-[#6D4E1B] hover:text-[#1F1C1A] underline underline-offset-4"
          >
            Explore Regional Community Guides →
          </Link>
        </section>

        {/* Platform Capabilities */}
        <section aria-labelledby="about-capabilities-heading" className="space-y-6">
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#6D4E1B] mb-1">
              What This Demo Showcases
            </p>
            <h2
              id="about-capabilities-heading"
              className="font-serif text-3xl sm:text-4xl text-[#1F1C1A]"
            >
              Built by CodingSoft Technology for Modern Realtors
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CAPABILITIES.map((cap) => (
              <article
                key={cap.title}
                className="bg-white border border-[#DDD5C7] p-6 sm:p-7"
              >
                <h3 className="font-serif text-2xl text-[#1F1C1A] mb-2">
                  {cap.title}
                </h3>
                <p className="text-sm text-[#544C45] leading-relaxed">
                  {cap.description}
                </p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
