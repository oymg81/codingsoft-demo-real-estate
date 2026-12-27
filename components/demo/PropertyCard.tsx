"use client";

import Image from "next/image";
import Link from "next/link";
import type { DemoProperty } from "@/lib/demo/types";
import { formatCurrency, formatNumber } from "@/lib/demo/filtering";
import { useFavorites } from "./FavoritesProvider";

interface PropertyCardProps {
  property: DemoProperty;
  basePath: string;
}

export default function PropertyCard({
  property,
  basePath,
}: PropertyCardProps) {
  const { isFavorite, toggleFavorite, hydrated } = useFavorites();
  const saved = hydrated && isFavorite(property.id);
  const cover = property.gallery[0];

  return (
    <article className="group bg-white border border-[#DDD5C7] hover:border-[#876324] transition-colors duration-300 flex flex-col overflow-hidden">
      {/* Image Header */}
      <div className="relative aspect-[16/10] bg-[#ECE6DC] overflow-hidden">
        <Link
          href={`${basePath}/properties/${property.slug}`}
          className="block w-full h-full"
          aria-label={`View details for ${property.title} in ${property.city}`}
        >
          <Image
            src={cover.src}
            alt={cover.alt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </Link>

        {/* Demo Status Badge */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 pointer-events-none">
          <span className="bg-[#1F1C1A]/90 text-[#E3C78B] text-[10px] font-semibold tracking-[0.16em] uppercase px-2.5 py-1">
            {property.listingStatus}
          </span>
        </div>

        {/* Save to Favorites */}
        <button
          type="button"
          onClick={() => toggleFavorite(property.id)}
          aria-pressed={saved}
          aria-label={
            saved
              ? `Remove ${property.title} from favorites`
              : `Save ${property.title} to favorites`
          }
          className="absolute top-3 right-3 min-w-[40px] min-h-[40px] flex items-center justify-center bg-[#FAF8F4]/95 hover:bg-white border border-[#DDD5C7] text-[#1F1C1A] transition-colors duration-200 cursor-pointer"
        >
          <svg
            aria-hidden="true"
            className={`w-4 h-4 transition-colors duration-200 ${
              saved ? "fill-[#876324] text-[#876324]" : "fill-none text-[#3D3732]"
            }`}
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.8}
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
        </button>

        {/* Property Type Pill */}
        <span className="absolute bottom-3 left-3 bg-[#FAF8F4]/95 text-[#1F1C1A] text-[11px] font-medium px-2.5 py-1 pointer-events-none">
          {property.propertyType}
        </span>
      </div>

      {/* Card Content */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col">
        <div className="flex items-baseline justify-between gap-2 mb-1.5">
          <p className="font-serif text-2xl font-semibold text-[#1F1C1A]">
            {formatCurrency(property.price)}
          </p>
          <span className="text-[11px] font-medium tracking-wider uppercase text-[#6D4E1B]">
            Fictional Demo
          </span>
        </div>

        <h3 className="font-serif text-xl text-[#1F1C1A] leading-snug mb-1">
          <Link
            href={`${basePath}/properties/${property.slug}`}
            className="hover:text-[#6D4E1B] transition-colors duration-200"
          >
            {property.title}
          </Link>
        </h3>

        <p className="text-sm text-[#544C45] mb-4">
          {property.address} · {property.city}, {property.state} {property.zipCode}
        </p>

        {/* Specs */}
        <dl className="grid grid-cols-3 gap-2 py-3.5 border-y border-[#ECE6DC] text-xs text-[#3D3732] mb-5">
          <div>
            <dt className="text-[#544C45] uppercase tracking-wider text-[10px]">
              Beds
            </dt>
            <dd className="font-semibold text-sm text-[#1F1C1A] mt-0.5">
              {property.bedrooms}
            </dd>
          </div>
          <div>
            <dt className="text-[#544C45] uppercase tracking-wider text-[10px]">
              Baths
            </dt>
            <dd className="font-semibold text-sm text-[#1F1C1A] mt-0.5">
              {property.bathrooms}
            </dd>
          </div>
          <div>
            <dt className="text-[#544C45] uppercase tracking-wider text-[10px]">
              Living Area
            </dt>
            <dd className="font-semibold text-sm text-[#1F1C1A] mt-0.5">
              {formatNumber(property.sqft)} sq ft
            </dd>
          </div>
        </dl>

        {/* Footer CTA */}
        <div className="mt-auto flex items-center justify-between gap-3">
          <span className="text-xs text-[#544C45]">{property.subregion}</span>
          <Link
            href={`${basePath}/properties/${property.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#6D4E1B] hover:text-[#1F1C1A] transition-colors duration-200"
          >
            View Property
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
      </div>
    </article>
  );
}
