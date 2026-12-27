"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  readFavorites,
  toggleFavoriteId,
  writeFavorites,
} from "@/lib/demo/favorites";

interface FavoritesContextValue {
  favorites: string[];
  isFavorite: (propertyId: string) => boolean;
  toggleFavorite: (propertyId: string) => void;
  clearFavorites: () => void;
  storageAvailable: boolean;
  hydrated: boolean;
}

const FavoritesContext = createContext<FavoritesContextValue | null>(null);

interface FavoritesProviderProps {
  storageKey: string;
  children: React.ReactNode;
}

export function FavoritesProvider({
  storageKey,
  children,
}: FavoritesProviderProps) {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [storageAvailable, setStorageAvailable] = useState(true);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const result = readFavorites(storageKey);
    // Sync client-only browser storage after hydration without SSR mismatch
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setFavorites(result.ids);
    setStorageAvailable(result.storageAvailable);
    setHydrated(true);
  }, [storageKey]);

  const toggleFavorite = useCallback(
    (propertyId: string) => {
      setFavorites((prev) => {
        const next = toggleFavoriteId(prev, propertyId);
        const result = writeFavorites(storageKey, next);
        if (!result.persisted) {
          setStorageAvailable(false);
        }
        return result.ids;
      });
    },
    [storageKey]
  );

  const clearFavorites = useCallback(() => {
    setFavorites([]);
    const result = writeFavorites(storageKey, []);
    if (!result.persisted) {
      setStorageAvailable(false);
    }
  }, [storageKey]);

  const isFavorite = useCallback(
    (propertyId: string) => favorites.includes(propertyId),
    [favorites]
  );

  const value = useMemo<FavoritesContextValue>(
    () => ({
      favorites,
      isFavorite,
      toggleFavorite,
      clearFavorites,
      storageAvailable,
      hydrated,
    }),
    [favorites, isFavorite, toggleFavorite, clearFavorites, storageAvailable, hydrated]
  );

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites(): FavoritesContextValue {
  const ctx = useContext(FavoritesContext);
  if (!ctx) {
    throw new Error("useFavorites must be used within a FavoritesProvider");
  }
  return ctx;
}
