"use client";

import { useFavorites } from "./FavoritesProvider";

interface FavoriteToggleButtonProps {
  propertyId: string;
  propertyTitle: string;
}

export default function FavoriteToggleButton({
  propertyId,
  propertyTitle,
}: FavoriteToggleButtonProps) {
  const { isFavorite, toggleFavorite, storageAvailable, hydrated } =
    useFavorites();
  const saved = hydrated && isFavorite(propertyId);

  return (
    <div className="flex flex-col items-start sm:items-end gap-1.5">
      <button
        type="button"
        onClick={() => toggleFavorite(propertyId)}
        aria-pressed={saved}
        data-testid="detail-favorite-toggle"
        className={`inline-flex items-center gap-2 min-h-[48px] px-5 py-3 border text-xs font-semibold tracking-[0.18em] uppercase transition-colors duration-200 cursor-pointer ${
          saved
            ? "bg-[#1F1C1A] border-[#1F1C1A] text-[#E3C78B]"
            : "bg-white border-[#C9BFAF] text-[#1F1C1A] hover:border-[#876324] hover:text-[#6D4E1B]"
        }`}
      >
        <svg
          aria-hidden="true"
          className={`w-4 h-4 ${
            saved ? "fill-[#E3C78B] text-[#E3C78B]" : "fill-none text-current"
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
        {saved ? "Saved to Favorites" : "Save to Favorites"}
        <span className="sr-only"> for {propertyTitle}</span>
      </button>
      {hydrated && !storageAvailable && (
        <p className="text-[11px] text-[#544C45]">
          Saved for this session only (browser storage unavailable).
        </p>
      )}
    </div>
  );
}
