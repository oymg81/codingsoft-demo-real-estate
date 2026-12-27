import type { Metadata } from "next";
import { CALIFORNIA_DEMO_CONFIG } from "@/lib/demo/regions/california/config";
import SellerValuationForm from "@/components/demo/SellerValuationForm";

export const metadata: Metadata = {
  title: "What's Your Home Worth? | Seller Consultation",
  description:
    "Simulated Southern California seller market analysis request demonstration. No fabricated automated valuations.",
};

const CMA_PILLARS = [
  {
    title: "Hyper-Local Comparable Sales",
    description:
      "Automated formulas miss street-by-street nuances like canyon views, cul-de-sac positioning, and architectural pedigree. A real advisor reviews verified local comps.",
  },
  {
    title: "Condition & Upgrade Context",
    description:
      "Kitchen renovations, outdoor loggias, natural materials, and floor-plan flow significantly influence buyer demand and are evaluated in person.",
  },
  {
    title: "Editorial Listing Presentation",
    description:
      "In a live CodingSoft realtor website, every listing receives tailored editorial photography galleries, neighborhood storytelling, and clean mobile inquiry flows.",
  },
];

export default function CaliforniaSellPage() {
  const { branding, propertyTypes } = CALIFORNIA_DEMO_CONFIG;

  return (
    <div className="py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-14">
        {/* Hero Header */}
        <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-[#DDD5C7] pb-10">
          <div className="lg:col-span-8">
            <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[#6D4E1B] mb-2">
              Seller Advisory · Fictional Demo Experience
            </p>
            <h1 className="font-serif text-4xl sm:text-6xl text-[#1F1C1A] mb-4">
              What&apos;s Your Home Worth?
            </h1>
            <p className="text-base sm:text-lg text-[#544C45] leading-relaxed max-w-2xl">
              Discover how a modern realtor website captures high-intent seller
              inquiries with transparency. Rather than outputting an inaccurate
              instant estimate, this workflow connects homeowners to a
              personalized Comparative Market Analysis.
            </p>
          </div>
          <div className="lg:col-span-4 bg-[#F2EDE4] border border-[#DDD5C7] p-5 text-xs text-[#3D3732] leading-relaxed">
            <p className="font-semibold uppercase tracking-[0.16em] text-[#6D4E1B] mb-1.5">
              Demo Integrity Note
            </p>
            <p>
              This form simulates a valuation consultation request locally in
              your browser. It intentionally does not generate fabricated
              automated home prices and does not transmit or store personal
              information.
            </p>
          </div>
        </header>

        {/* Why Personalized Analysis Matters */}
        <section aria-labelledby="cma-pillars-heading">
          <h2 id="cma-pillars-heading" className="sr-only">
            Components of a personalized market analysis
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CMA_PILLARS.map((pillar) => (
              <article
                key={pillar.title}
                className="bg-white border border-[#DDD5C7] p-6"
              >
                <h3 className="font-serif text-2xl text-[#1F1C1A] mb-2">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#544C45] leading-relaxed">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Seller Valuation Request Form */}
        <section aria-label="Home valuation request form">
          <SellerValuationForm
            branding={branding}
            propertyTypes={propertyTypes}
          />
        </section>
      </div>
    </div>
  );
}
