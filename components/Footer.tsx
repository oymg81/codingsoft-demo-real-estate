"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const CTA_URL =
  "https://www.codingsoft.tech/start-project/?industry=real-estate&source=real-estate-demo";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Properties", href: "#properties" },
  { label: "Communities", href: "#communities" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const SERVICES = [
  "Real Estate Websites",
  "IDX Integration",
  "Lead Generation",
  "Branding & Design",
  "SEO & Marketing",
  "CRM Integration",
];

const SOCIAL_LINKS = [
  {
    label: "Connect on LinkedIn — Request This Website",
    href: CTA_URL,
    icon: (
      <svg aria-hidden="true" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.327-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "Follow on Instagram — Request This Website",
    href: CTA_URL,
    icon: (
      <svg aria-hidden="true" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
  },
  {
    label: "Follow on Facebook — Request This Website",
    href: CTA_URL,
    icon: (
      <svg aria-hidden="true" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
];

function FooterLogo() {
  const [imgError, setImgError] = useState(false);
  if (imgError) {
    return (
      <div>
        <span className="font-serif text-[#C8A15A] text-2xl font-semibold tracking-wider block">
          CodingSoft
        </span>
        <span className="text-[#D6D1CB] text-sm tracking-[0.2em] uppercase">
          Technology
        </span>
      </div>
    );
  }
  return (
    <Image
      src="/branding/logo-principal.png"
      alt="CodingSoft Technology — Realtors Website"
      width={1200}
      height={320}
      sizes="(max-width: 768px) 280px, 340px"
      className="h-20 w-auto object-contain max-w-[280px] md:max-w-[340px]"
      onError={() => setImgError(true)}
    />
  );
}

export default function Footer() {
  return (
    <footer
      id="footer"
      role="contentinfo"
      className="bg-[#1A1616] border-t border-[#4A4444] relative overflow-hidden"
    >
      {/* ── Monogram Watermark (decorative, low-opacity) ── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <Image
          src="/branding/logo-monograma.png"
          alt=""
          width={500}
          height={500}
          className="w-[420px] h-[420px] object-contain opacity-[0.07] select-none"
          draggable={false}
        />
      </div>

      {/* Main Footer Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <FooterLogo />
            </div>
            <p className="text-[#D6D1CB] leading-relaxed mb-6 max-w-sm">
              CodingSoft Technology builds premium, conversion-focused websites
              and business systems for real estate professionals, brokers, and
              property teams.
            </p>
            <p className="text-xs text-[#C8A15A] tracking-[0.2em] uppercase mb-6">
              Websites That Open Doors
            </p>

            {/* Social */}
            <div className="flex gap-4">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="text-[#D6D1CB]/60 hover:text-[#C8A15A] transition-colors duration-200 border border-[#4A4444] hover:border-[#C8A15A]/50 p-2.5"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer navigation">
            <h3 className="text-xs tracking-[0.25em] uppercase text-[#C8A15A] mb-5 font-semibold">
              Navigation
            </h3>
            <ul className="space-y-3" role="list">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#D6D1CB] hover:text-[#C8A15A] transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <Link
                  href="/demo/california"
                  className="text-sm font-medium text-[#C8A15A] hover:text-[#E3C78B] transition-colors duration-200"
                >
                  Explore Live Demo (CA)
                </Link>
              </li>
            </ul>
          </nav>

          {/* Services */}
          <div>
            <h3 className="text-xs tracking-[0.25em] uppercase text-[#C8A15A] mb-5 font-semibold">
              Our Services
            </h3>
            <ul className="space-y-3" role="list">
              {SERVICES.map((svc) => (
                <li key={svc}>
                  <a
                    href={CTA_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[#D6D1CB] hover:text-[#C8A15A] transition-colors duration-200"
                  >
                    {svc}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* CTA Row */}
        <div className="mt-16 pt-10 border-t border-[#4A4444] flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-[#F8F8F8] font-serif text-xl mb-1">
              Ready to Get Started?
            </p>
            <p className="text-[#D6D1CB] text-sm">
              Request your custom real estate website today.
            </p>
          </div>
          <a
            href={CTA_URL}
            target="_blank"
            rel="noopener noreferrer"
            id="footer-cta"
            className="flex-shrink-0 bg-[#C8A15A] hover:bg-[#E3C78B] text-[#1F1F1F] font-semibold text-sm tracking-widest uppercase px-8 py-4 transition-all duration-200 hover:shadow-[0_8px_30px_rgba(200,161,90,0.4)] whitespace-nowrap"
          >
            Request This Website
          </a>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#4A4444]/60 bg-[#161212]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#D6D1CB]/50">
          <p>
            © {new Date().getFullYear()} CodingSoft Technology. All rights
            reserved.
          </p>
          <p className="text-center">
            Demo website created by CodingSoft Technology to showcase real
            estate web solutions.
          </p>
          <div className="flex gap-4">
            <a
              href="https://www.codingsoft.tech/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#C8A15A] transition-colors duration-200"
            >
              Privacy
            </a>
            <a
              href="https://www.codingsoft.tech/terms"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#C8A15A] transition-colors duration-200"
            >
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
