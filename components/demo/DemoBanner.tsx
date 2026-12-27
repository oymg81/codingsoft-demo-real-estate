import Link from "next/link";
import type { DemoBrandingConfig } from "@/lib/demo/types";

interface DemoBannerProps {
  branding: DemoBrandingConfig;
}

export default function DemoBanner({ branding }: DemoBannerProps) {
  return (
    <div
      role="region"
      aria-label="Interactive demonstration notice"
      className="bg-[#181515] border-b border-[#3E3734] text-[#D6D1CB]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-2.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-xs">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="inline-flex items-center gap-2 font-medium text-[#E3C78B]">
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rounded-full bg-[#C8A15A]"
            />
            {branding.demoBannerText}
          </span>
          <span aria-hidden="true" className="hidden sm:inline text-[#6E6560]">
            |
          </span>
          <Link
            href="/"
            className="text-[#D6D1CB] hover:text-[#E3C78B] underline underline-offset-4 transition-colors duration-200"
          >
            CodingSoft Overview
          </Link>
        </div>

        <a
          href={branding.commercialCtaUrl}
          target="_blank"
          rel="noopener noreferrer"
          id="demo-banner-commercial-cta"
          className="inline-flex items-center gap-1.5 bg-[#C8A15A] hover:bg-[#E3C78B] text-[#1F1C1A] font-semibold tracking-wider uppercase px-3.5 py-1.5 text-[11px] transition-colors duration-200"
        >
          {branding.commercialCtaLabel}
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
        </a>
      </div>
    </div>
  );
}
