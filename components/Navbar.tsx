"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";

const CTA_URL =
  "https://www.codingsoft.tech/start-project/?industry=real-estate&source=real-estate-demo";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Properties", href: "#properties" },
  { label: "Communities", href: "#communities" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

function NavbarLogo() {
  const [imgError, setImgError] = useState(false);
  if (imgError) {
    return (
      <span className="font-serif text-[#C8A15A] text-xl font-semibold tracking-wider">
        CodingSoft
      </span>
    );
  }
  return (
    <Image
      src="/branding/logo-navbar.png"
      alt="CodingSoft Technology — Realtors Website"
      width={800}
      height={200}
      priority
      sizes="(max-width: 1023px) 160px, 210px"
      className="
        h-12 w-auto object-contain
        max-w-[160px]
        lg:max-w-[210px]
      "
      onError={() => setImgError(true)}
    />
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 60);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  return (
    <header
      role="banner"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#1F1F1F]/95 backdrop-blur-md border-b border-[#4A4444] shadow-2xl"
          : "bg-transparent"
      }`}
    >
      <nav
        aria-label="Main navigation"
        className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between"
      >
        {/* Logo */}
        <a
          href="#home"
          aria-label="CodingSoft Technology — Real Estate Demo"
          className="flex-shrink-0"
        >
          <NavbarLogo />
        </a>

        {/* Desktop Nav Links */}
        <ul className="hidden lg:flex items-center gap-7" role="list">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium tracking-widest uppercase text-[#D6D1CB] hover:text-[#C8A15A] transition-colors duration-200 relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#C8A15A] group-hover:w-full transition-all duration-300" />
              </a>
            </li>
          ))}
          <li>
            <Link
              href="/demo/california"
              id="navbar-live-demo"
              className="text-sm font-semibold tracking-widest uppercase text-[#C8A15A] hover:text-[#E3C78B] transition-colors duration-200 border-b border-[#C8A15A]/60 pb-0.5"
            >
              Live Demo
            </Link>
          </li>
        </ul>

        {/* Desktop CTA */}
        <a
          href={CTA_URL}
          target="_blank"
          rel="noopener noreferrer"
          id="navbar-cta"
          className="hidden lg:inline-flex items-center gap-2 bg-[#C8A15A] hover:bg-[#E3C78B] text-[#1F1F1F] text-sm font-semibold tracking-widest uppercase px-6 py-3 transition-all duration-200 hover:shadow-[0_0_20px_rgba(200,161,90,0.4)]"
        >
          Request This Website
        </a>

        {/* Mobile Hamburger */}
        <button
          id="mobile-menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((o) => !o)}
          className="lg:hidden flex flex-col gap-1.5 p-2"
        >
          <span
            className={`block h-px w-6 bg-[#F8F8F8] transition-all duration-300 ${
              menuOpen ? "rotate-45 translate-y-2.5" : ""
            }`}
          />
          <span
            className={`block h-px w-6 bg-[#F8F8F8] transition-all duration-300 ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-px w-6 bg-[#F8F8F8] transition-all duration-300 ${
              menuOpen ? "-rotate-45 -translate-y-2.5" : ""
            }`}
          />
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          menuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        } bg-[#1F1F1F]/98 backdrop-blur-md border-b border-[#4A4444]`}
      >
        <ul className="flex flex-col px-6 py-6 gap-4" role="list">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block text-base font-medium tracking-widest uppercase text-[#D6D1CB] hover:text-[#C8A15A] transition-colors duration-200 py-2 border-b border-[#4A4444]/50"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <Link
              href="/demo/california"
              onClick={() => setMenuOpen(false)}
              className="block text-base font-semibold tracking-widest uppercase text-[#C8A15A] hover:text-[#E3C78B] transition-colors duration-200 py-2 border-b border-[#4A4444]/50"
            >
              Explore Live Demo
            </Link>
          </li>
          <li className="pt-2">
            <a
              href={CTA_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="block w-full text-center bg-[#C8A15A] hover:bg-[#E3C78B] text-[#1F1F1F] text-sm font-semibold tracking-widest uppercase px-6 py-4 transition-all duration-200"
            >
              Request This Website
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
