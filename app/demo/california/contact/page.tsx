import type { Metadata } from "next";
import Link from "next/link";
import { CALIFORNIA_DEMO_CONFIG } from "@/lib/demo/regions/california/config";
import GeneralContactForm from "@/components/demo/GeneralContactForm";

export const metadata: Metadata = {
  title: "Contact Pacific Crest Realty (Demo)",
  description:
    "Interactive contact form demonstration for the Southern California real estate prototype. No personal data is transmitted.",
};

export default function CaliforniaContactPage() {
  const { branding, basePath } = CALIFORNIA_DEMO_CONFIG;

  return (
    <div className="py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
        <header className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[#6D4E1B] mb-2">
            Client Inquiry Demonstration
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#1F1C1A] mb-4">
            Contact {branding.brandName}
          </h1>
          <p className="text-base text-[#544C45] leading-relaxed">
            Test the general contact workflow below to see inline validation and
            simulated client confirmation. Because this is a fictional realtor
            demo, no messages are sent or stored.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Contact Form */}
          <div className="lg:col-span-7">
            <GeneralContactForm branding={branding} />
          </div>

          {/* Fictional Office Details & Commercial CTA */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#DDD5C7] p-6 sm:p-7 space-y-4">
              <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#6D4E1B]">
                Fictional Brand Placeholder Details
              </p>
              <h2 className="font-serif text-2xl text-[#1F1C1A]">
                Demo Office Information
              </h2>
              <dl className="space-y-3 text-sm text-[#3D3732]">
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#544C45]">
                    Service Region
                  </dt>
                  <dd className="font-medium mt-0.5">
                    {branding.serviceAreas.join(" · ")}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#544C45]">
                    Fictional Demo Address
                  </dt>
                  <dd className="mt-0.5">{branding.demoOfficeAddress}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#544C45]">
                    Fictional Demo Phone
                  </dt>
                  <dd className="mt-0.5">{branding.demoPhone}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#544C45]">
                    Fictional Demo Email
                  </dt>
                  <dd className="mt-0.5">{branding.demoEmail}</dd>
                </div>
              </dl>

              <div className="pt-3 border-t border-[#ECE6DC] flex flex-wrap gap-4 text-xs font-semibold tracking-[0.16em] uppercase">
                <Link
                  href={`${basePath}/buy`}
                  className="text-[#6D4E1B] hover:text-[#1F1C1A] underline underline-offset-4"
                >
                  Buyer Form →
                </Link>
                <Link
                  href={`${basePath}/sell`}
                  className="text-[#6D4E1B] hover:text-[#1F1C1A] underline underline-offset-4"
                >
                  Seller Form →
                </Link>
              </div>
            </div>

            {/* Separate Commercial Inquiry Box for Agents */}
            <div className="bg-[#1F1C1A] text-[#FAF8F4] border border-[#3E3734] p-6 sm:p-7 space-y-4">
              <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#E3C78B]">
                For Real Estate Professionals
              </p>
              <h2 className="font-serif text-2xl text-[#FAF8F4]">
                Interested in a Custom Website Like This?
              </h2>
              <p className="text-sm text-[#D6D1CB] leading-relaxed">
                CodingSoft Technology designs and engineers custom real estate
                websites tailored to your brand, MLS/IDX search requirements,
                and CRM lead routing.
              </p>
              <a
                href={branding.commercialCtaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-full min-h-[48px] bg-[#C8A15A] hover:bg-[#E3C78B] text-[#1F1C1A] text-xs font-semibold tracking-[0.2em] uppercase px-6 py-3.5 transition-colors duration-200"
              >
                {branding.commercialCtaLabel}
              </a>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
