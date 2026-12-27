import Link from "next/link";
import type { RegionDemoConfig } from "@/lib/demo/types";

interface DemoFooterProps {
  config: RegionDemoConfig;
}

export default function DemoFooter({ config }: DemoFooterProps) {
  const { branding, navigation, cities, basePath } = config;

  return (
    <footer
      role="contentinfo"
      className="bg-[#1B1817] text-[#D6D1CB] border-t border-[#3E3734]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16">
        {/* Commercial Callout Strip */}
        <div className="bg-[#262120] border border-[#4A4444] p-6 sm:p-8 mb-14 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.25em] uppercase text-[#C8A15A] mb-2">
              {branding.demoBannerText}
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#F8F8F8] mb-2">
              Want a Custom Real Estate Experience Like This for Your Brand?
            </h2>
            <p className="text-sm text-[#D6D1CB] leading-relaxed">
              Every listing search, neighborhood guide, and lead-capture flow
              shown here can be tailored to your brokerage, local MLS/IDX feed,
              and brand identity.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <a
              href={branding.commercialCtaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-[#C8A15A] hover:bg-[#E3C78B] text-[#1F1C1A] font-semibold text-xs tracking-[0.2em] uppercase px-7 py-4 transition-colors duration-200 whitespace-nowrap"
            >
              {branding.commercialCtaLabel}
            </a>
            <Link
              href="/"
              className="inline-flex items-center justify-center border border-[#5A524D] hover:border-[#C8A15A] text-[#F8F8F8] hover:text-[#E3C78B] font-medium text-xs tracking-[0.2em] uppercase px-6 py-4 transition-colors duration-200 whitespace-nowrap"
            >
              Back to Overview
            </Link>
          </div>
        </div>

        {/* Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Summary */}
          <div className="lg:col-span-2">
            <p className="font-serif text-2xl text-[#F8F8F8] font-semibold mb-1">
              {branding.brandName}
            </p>
            <p className="text-xs tracking-[0.2em] uppercase text-[#C8A15A] mb-4">
              {branding.brandTagline}
            </p>
            <p className="text-sm text-[#D6D1CB] leading-relaxed max-w-md mb-5">
              {branding.fictionalNotice}
            </p>
            <dl className="space-y-1.5 text-xs text-[#D6D1CB]/90">
              <div>
                <dt className="inline font-semibold text-[#F8F8F8]">Demo Office: </dt>
                <dd className="inline">{branding.demoOfficeAddress}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-[#F8F8F8]">Demo Phone: </dt>
                <dd className="inline">{branding.demoPhone}</dd>
              </div>
              <div>
                <dt className="inline font-semibold text-[#F8F8F8]">Demo Email: </dt>
                <dd className="inline">{branding.demoEmail}</dd>
              </div>
            </dl>
          </div>

          {/* Demo Navigation */}
          <nav aria-label={`${branding.brandName} footer`}>
            <h3 className="text-xs font-semibold tracking-[0.22em] uppercase text-[#C8A15A] mb-4">
              Explore Demo
            </h3>
            <ul className="space-y-2.5" role="list">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-[#D6D1CB] hover:text-[#E3C78B] transition-colors duration-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Featured Cities */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.22em] uppercase text-[#C8A15A] mb-4">
              Featured Cities
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2" role="list">
              {cities.map((city) => (
                <li key={city}>
                  <Link
                    href={`${basePath}/properties?city=${encodeURIComponent(city)}`}
                    className="text-sm text-[#D6D1CB] hover:text-[#E3C78B] transition-colors duration-200"
                  >
                    {city}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Legal / Integrity Notice */}
        <div className="mt-12 pt-6 border-t border-[#3E3734] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#D6D1CB]/75">
          <p>
            Fictional realtor demonstration created by CodingSoft Technology.
            Properties shown are sample demo records and are not offered for sale.
          </p>
          <p className="shrink-0">No personal data is transmitted or stored.</p>
        </div>
      </div>
    </footer>
  );
}
