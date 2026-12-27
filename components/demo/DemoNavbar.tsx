"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { DemoBrandingConfig, DemoNavItem } from "@/lib/demo/types";
import { useFavorites } from "./FavoritesProvider";

interface DemoNavbarProps {
  branding: DemoBrandingConfig;
  navigation: DemoNavItem[];
  basePath: string;
}

export default function DemoNavbar({
  branding,
  navigation,
  basePath,
}: DemoNavbarProps) {
  const pathname = usePathname();
  const { favorites, hydrated } = useFavorites();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const isActive = (href: string) => {
    if (href === basePath) {
      return pathname === basePath;
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F4]/95 backdrop-blur-sm border-b border-[#DDD5C7] text-[#1F1C1A]">
      <a
        href="#demo-main-content"
        className="visually-hidden fixed top-2 left-2 z-50 bg-[#1F1C1A] text-[#FAF8F4] px-4 py-2.5 text-sm font-medium"
      >
        Skip to main content
      </a>

      <nav
        aria-label={`${branding.brandName} primary`}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-20 flex items-center justify-between gap-4"
      >
        {/* Fictional Realtor Brand Wordmark */}
        <Link
          href={basePath}
          className="flex flex-col leading-none group min-w-0"
        >
          <span className="font-serif text-xl sm:text-2xl font-semibold tracking-wide text-[#1F1C1A] group-hover:text-[#876324] transition-colors duration-200 truncate">
            {branding.brandName}
          </span>
          <span className="text-[10px] tracking-[0.12em] sm:tracking-[0.2em] uppercase text-[#544C45] mt-1">
            {branding.regionLabel} Demo
          </span>
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden lg:flex items-center gap-6" role="list">
          {navigation.map((item) => {
            const active = isActive(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`text-xs font-medium tracking-[0.18em] uppercase py-2 transition-colors duration-200 border-b-2 ${
                    active
                      ? "text-[#6D4E1B] border-[#876324]"
                      : "text-[#3D3732] border-transparent hover:text-[#6D4E1B] hover:border-[#876324]/40"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right Controls */}
        <div className="flex items-center gap-3">
          <Link
            href={`${basePath}/properties?favorites=1`}
            aria-label={`Saved properties (${hydrated ? favorites.length : 0})`}
            className="inline-flex items-center gap-1.5 min-h-[44px] px-3 py-2 border border-[#DDD5C7] hover:border-[#876324] bg-white text-xs font-medium tracking-wider uppercase text-[#1F1C1A] hover:text-[#6D4E1B] transition-colors duration-200"
          >
            <svg
              aria-hidden="true"
              className={`w-4 h-4 ${
                hydrated && favorites.length > 0
                  ? "fill-[#876324] text-[#876324]"
                  : "fill-none text-[#544C45]"
              }`}
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.75}
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
            <span className="hidden sm:inline">Saved</span>
            <span
              data-testid="nav-favorites-count"
              className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 text-[11px] font-semibold bg-[#F2EDE4] text-[#1F1C1A]"
            >
              {hydrated ? favorites.length : 0}
            </span>
          </Link>

          <Link
            href={`${basePath}/contact`}
            className="hidden md:inline-flex items-center justify-center min-h-[44px] bg-[#1F1C1A] hover:bg-[#352F2B] text-[#FAF8F4] text-xs font-semibold tracking-[0.18em] uppercase px-5 py-2.5 transition-colors duration-200"
          >
            Inquire
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="demo-mobile-menu"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] border border-[#DDD5C7] bg-white text-[#1F1C1A] cursor-pointer"
          >
            {menuOpen ? (
              <svg
                aria-hidden="true"
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.75}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.75}
                  d="M4 7h16M4 12h16M4 17h16"
                />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div
          id="demo-mobile-menu"
          className="lg:hidden bg-[#FAF8F4] border-t border-[#DDD5C7] px-4 sm:px-6 py-5"
        >
          <ul className="flex flex-col gap-1" role="list">
            {navigation.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={`block py-3 px-3 text-sm font-medium tracking-[0.16em] uppercase border-l-2 transition-colors duration-200 ${
                      active
                        ? "border-[#876324] bg-[#F2EDE4] text-[#1F1C1A]"
                        : "border-transparent text-[#3D3732] hover:bg-[#F2EDE4]/70"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 pt-4 border-t border-[#DDD5C7] flex flex-col gap-2.5">
            <Link
              href={`${basePath}/sell`}
              onClick={() => setMenuOpen(false)}
              className="block w-full text-center bg-[#1F1C1A] text-[#FAF8F4] text-xs font-semibold tracking-[0.18em] uppercase py-3.5"
            >
              What&apos;s My Home Worth?
            </Link>
            <a
              href={branding.commercialCtaUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="block w-full text-center border border-[#876324] text-[#6D4E1B] text-xs font-semibold tracking-[0.18em] uppercase py-3.5"
            >
              {branding.commercialCtaLabel}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
