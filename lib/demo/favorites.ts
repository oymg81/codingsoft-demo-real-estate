export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export function getBrowserStorage(): StorageLike | null {
  if (typeof window === "undefined") return null;
  try {
    const storage = window.localStorage;
    const probeKey = "__codingsoft_demo_probe__";
    storage.setItem(probeKey, "1");
    storage.removeItem(probeKey);
    return storage;
  } catch {
    return null;
  }
}

export function readFavorites(
  storageKey: string,
  storage: StorageLike | null = getBrowserStorage()
): { ids: string[]; storageAvailable: boolean } {
  if (!storage) {
    return { ids: [], storageAvailable: false };
  }

  try {
    const raw = storage.getItem(storageKey);
    if (!raw) {
      return { ids: [], storageAvailable: true };
    }
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return { ids: [], storageAvailable: true };
    }
    const validIds = Array.from(
      new Set(parsed.filter((item): item is string => typeof item === "string" && item.length > 0))
    );
    return { ids: validIds, storageAvailable: true };
  } catch {
    return { ids: [], storageAvailable: false };
  }
}

export function writeFavorites(
  storageKey: string,
  ids: readonly string[],
  storage: StorageLike | null = getBrowserStorage()
): { persisted: boolean; ids: string[] } {
  const uniqueIds = Array.from(new Set(ids));
  if (!storage) {
    return { persisted: false, ids: uniqueIds };
  }

  try {
    storage.setItem(storageKey, JSON.stringify(uniqueIds));
    return { persisted: true, ids: uniqueIds };
  } catch {
    return { persisted: false, ids: uniqueIds };
  }
}

export function toggleFavoriteId(
  currentIds: readonly string[],
  propertyId: string
): string[] {
  if (currentIds.includes(propertyId)) {
    return currentIds.filter((id) => id !== propertyId);
  }
  return [...currentIds, propertyId];
}
