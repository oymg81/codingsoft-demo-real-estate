import test from "node:test";
import assert from "node:assert/strict";
import {
  readFavorites,
  toggleFavoriteId,
  writeFavorites,
  type StorageLike,
} from "../lib/demo/favorites";
import { filterAndSortProperties, DEFAULT_FILTERS } from "../lib/demo/filtering";
import { CALIFORNIA_PROPERTIES } from "../lib/demo/regions/california/properties";

function createMemoryStorage(): StorageLike {
  const store = new Map<string, string>();
  return {
    getItem(key) {
      return store.has(key) ? store.get(key)! : null;
    },
    setItem(key, value) {
      store.set(key, value);
    },
    removeItem(key) {
      store.delete(key);
    },
  };
}

function createThrowingStorage(): StorageLike {
  return {
    getItem() {
      throw new Error("SecurityError: storage blocked");
    },
    setItem() {
      throw new Error("QuotaExceededError: storage blocked");
    },
    removeItem() {
      throw new Error("SecurityError: storage blocked");
    },
  };
}

test("Favorites persist, toggle, and deduplicate cleanly in localStorage", () => {
  const storage = createMemoryStorage();
  const key = "test:favorites";

  assert.deepEqual(readFavorites(key, storage), {
    ids: [],
    storageAvailable: true,
  });

  const added = toggleFavoriteId([], "ca-prop-01");
  const writeResult = writeFavorites(key, added, storage);
  assert.equal(writeResult.persisted, true);
  assert.deepEqual(readFavorites(key, storage), {
    ids: ["ca-prop-01"],
    storageAvailable: true,
  });

  const removed = toggleFavoriteId(added, "ca-prop-01");
  writeFavorites(key, removed, storage);
  assert.deepEqual(readFavorites(key, storage), {
    ids: [],
    storageAvailable: true,
  });
});

test("Favorites filter returns only saved listings", () => {
  const saved = ["ca-prop-01", "ca-prop-05"];
  const filtered = filterAndSortProperties(
    CALIFORNIA_PROPERTIES,
    { ...DEFAULT_FILTERS, favoritesOnly: true },
    saved
  );
  assert.equal(filtered.length, 2);
  assert.deepEqual(
    filtered.map((p) => p.id).sort(),
    ["ca-prop-01", "ca-prop-05"]
  );
});

test("Favorites gracefully handle unavailable, throwing, or corrupted storage", () => {
  const key = "test:favorites";

  // Null storage (e.g., SSR or disabled cookies/storage)
  assert.deepEqual(readFavorites(key, null), {
    ids: [],
    storageAvailable: false,
  });
  assert.deepEqual(writeFavorites(key, ["ca-prop-02"], null), {
    persisted: false,
    ids: ["ca-prop-02"],
  });

  // Throwing storage (private browsing / SecurityError)
  const throwing = createThrowingStorage();
  assert.deepEqual(readFavorites(key, throwing), {
    ids: [],
    storageAvailable: false,
  });
  assert.deepEqual(writeFavorites(key, ["ca-prop-03"], throwing), {
    persisted: false,
    ids: ["ca-prop-03"],
  });

  // Corrupted JSON in storage
  const corrupted = createMemoryStorage();
  corrupted.setItem(key, "{invalid-json");
  assert.deepEqual(readFavorites(key, corrupted), {
    ids: [],
    storageAvailable: false,
  });
});
