import type { Metadata } from "next";
import Link from "next/link";
import { CALIFORNIA_DEMO_CONFIG } from "@/lib/demo/regions/california/config";
import BuyerConsultationForm from "@/components/demo/BuyerConsultationForm";

export const metadata: Metadata = {
  title: "Buy a Home in Southern California",
  description:
    "Interactive buyer consultation demonstration for Orange County, Los Angeles, and the Inland Empire.",
};

const BUYER_STEPS = [
  {
    step: "01",
    title: "Discovery & Neighborhood Alignment",
    description:
      "Clarify architectural style, commute corridors, and lifestyle priorities across coastal, hillside, and foothill communities.",
  },
  {
    step: "02",
    title: "Curated Property Search",
    description:
      "Compare filtered residences, track saved favorites, and evaluate floor plans and neighborhood nuance side by side.",
  },
  {
    step: "03",
    title: "Private Tours & Evaluation",
    description:
      "Tour selected homes in person or via live video walkthroughs with structured feedback on condition and local market context.",
  },
  {
    step: "04",
    title: "Negotiation & Closing Coordination",
    description:
      "Navigate offer strategy, inspections, disclosures, and escrow milestones with clear communication throughout.",
  },
];

export default function CaliforniaBuyPage() {
  const { branding, cities, propertyTypes, basePath } = CALIFORNIA_DEMO_CONFIG;

  return (
    <div className="py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-14">
        {/* Page Header */}
        <header className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[#6D4E1B] mb-2">
            Buyer Advisory · Fictional Demo Experience
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#1F1C1A] mb-4">
            Thoughtful Guidance for Southern California Home Buyers
          </h1>
          <p className="text-base text-[#544C45] leading-relaxed mb-6">
            Whether you are exploring coastal Newport Beach, master-planned
            Irvine villages, historic Fullerton, or foothill homes in Corona, a
            personalized buyer consultation aligns your search before touring.
          </p>
          <Link
            href={`${basePath}/properties`}
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase text-[#6D4E1B] hover:text-[#1F1C1A] border-b border-[#876324] pb-1 transition-colors"
          >
            Browse All 12 Fictional Demo Properties →
          </Link>
        </header>

        {/* Buyer Process Grid */}
        <section aria-labelledby="buyer-process-heading">
          <h2 id="buyer-process-heading" className="sr-only">
            Buyer guidance stages
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {BUYER_STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-white border border-[#DDD5C7] p-6"
              >
                <p className="font-serif text-2xl text-[#876324] mb-2">
                  {item.step}
                </p>
                <h3 className="font-serif text-xl text-[#1F1C1A] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#544C45] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Dedicated Buyer Consultation Form */}
        <section aria-label="Buyer consultation form">
          <BuyerConsultationForm
            branding={branding}
            cities={cities}
            propertyTypes={propertyTypes}
          />
        </section>
      </div>
    </div>
  );
}
