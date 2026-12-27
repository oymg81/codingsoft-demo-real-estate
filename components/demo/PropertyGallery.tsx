"use client";

import { useState } from "react";
import Image from "next/image";
import type { PropertyImage } from "@/lib/demo/types";

interface PropertyGalleryProps {
  title: string;
  images: PropertyImage[];
}

export default function PropertyGallery({
  title,
  images,
}: PropertyGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = images.length;
  const activeImage = images[activeIndex] ?? images[0];

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goPrev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goNext();
    }
  };

  return (
    <section
      aria-label={`${title} photo gallery`}
      onKeyDown={handleKeyDown}
      className="space-y-3"
    >
      {/* Main Active Image */}
      <div className="relative aspect-[16/10] w-full bg-[#ECE6DC] border border-[#DDD5C7] overflow-hidden">
        <Image
          src={activeImage.src}
          alt={activeImage.alt}
          fill
          preload
          fetchPriority="high"
          sizes="(max-width: 1024px) 100vw, 66vw"
          className="object-cover"
        />

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous property photo"
              className="absolute left-3 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] bg-[#1F1C1A]/80 hover:bg-[#1F1C1A] text-[#FAF8F4] flex items-center justify-center transition-colors duration-200 cursor-pointer"
            >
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
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next property photo"
              className="absolute right-3 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] bg-[#1F1C1A]/80 hover:bg-[#1F1C1A] text-[#FAF8F4] flex items-center justify-center transition-colors duration-200 cursor-pointer"
            >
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
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </>
        )}

        <div className="absolute bottom-3 right-3 bg-[#1F1C1A]/85 text-[#FAF8F4] text-xs font-medium px-3 py-1">
          {activeIndex + 1} / {total}
        </div>
      </div>

      {/* Caption */}
      <p className="text-xs text-[#544C45]" aria-live="polite">
        {activeImage.caption}
      </p>

      {/* Thumbnails */}
      {total > 1 && (
        <div
          className="grid grid-cols-3 sm:grid-cols-4 gap-3"
          role="group"
          aria-label="Gallery thumbnails"
        >
          {images.map((image, idx) => {
            const selected = idx === activeIndex;
            return (
              <button
                key={`${image.src}-${idx}`}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View photo ${idx + 1}: ${image.caption}`}
                aria-pressed={selected}
                className={`relative aspect-[16/10] overflow-hidden border-2 transition-opacity duration-200 cursor-pointer ${
                  selected
                    ? "border-[#876324] opacity-100"
                    : "border-[#DDD5C7] opacity-70 hover:opacity-100"
                }`}
              >
                <Image
                  src={image.src}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 33vw, 180px"
                  className="object-cover"
                />
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}
