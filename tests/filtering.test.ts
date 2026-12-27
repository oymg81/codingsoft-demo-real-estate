import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { CALIFORNIA_DEMO_CONFIG } from "../lib/demo/regions/california/config";
import {
  CALIFORNIA_PROPERTIES,
  getCaliforniaPropertyBySlug,
} from "../lib/demo/regions/california/properties";
import { CALIFORNIA_COMMUNITIES } from "../lib/demo/regions/california/communities";
import {
  DEFAULT_FILTERS,
  filterAndSortProperties,
  filtersToSearchParams,
  getRelatedProperties,
  hasActiveFilters,
  isPriceRangeInverted,
  mapHomepageSearchToDemoQuery,
  matchSouthFloridaShowcaseArea,
  resolveHomepageSearch,
  searchParamsToFilters,
} from "../lib/demo/filtering";

const REQUIRED_CITIES = [
  "Costa Mesa",
  "Irvine",
  "Newport Beach",
  "Huntington Beach",
  "Brea",
  "Fullerton",
  "Yorba Linda",
  "Anaheim Hills",
  "La Mirada",
  "Corona",
];

test("California dataset contains 12 fictional listings covering all 10 cities with unique, optimized local imagery", () => {
  assert.ok(
    CALIFORNIA_PROPERTIES.length >= 12,
    `Expected at least 12 listings, got ${CALIFORNIA_PROPERTIES.length}`
  );

  const presentCities = new Set(CALIFORNIA_PROPERTIES.map((p) => p.city));
  for (const requiredCity of REQUIRED_CITIES) {
    assert.ok(
      presentCities.has(requiredCity),
      `Missing required city in demo dataset: ${requiredCity}`
    );
  }

  const slugs = new Set<string>();
  const ids = new Set<string>();
  const primaryImages = new Set<string>();

  for (const property of CALIFORNIA_PROPERTIES) {
    assert.equal(property.isDemo, true);
    assert.ok(
      property.id && !ids.has(property.id),
      `Duplicate/empty id: ${property.id}`
    );
    assert.ok(
      property.slug && !slugs.has(property.slug),
      `Duplicate/empty slug: ${property.slug}`
    );
    assert.ok(
      property.gallery.length >= 3,
      `Expected at least 3 gallery images for ${property.slug}`
    );
    assert.ok(
      property.listingStatus.toLowerCase().includes("demo"),
      `Listing status must clearly identify demo data: ${property.listingStatus}`
    );

    ids.add(property.id);
    slugs.add(property.slug);

    // Every listing must have a unique primary exterior image
    const primarySrc = property.gallery[0].src;
    assert.equal(
      primaryImages.has(primarySrc),
      false,
      `Duplicate primary property image detected: ${primarySrc} on ${property.slug}`
    );
    primaryImages.add(primarySrc);

    // No duplicate images within a single gallery, no South Florida bleed, valid alt text & asset size
    const gallerySrcs = new Set<string>();
    for (const img of property.gallery) {
      assert.equal(
        gallerySrcs.has(img.src),
        false,
        `Duplicate image within gallery for ${property.slug}: ${img.src}`
      );
      gallerySrcs.add(img.src);
      assert.ok(
        img.src.startsWith("/images/demo/california/"),
        `California property must use California demo imagery, got ${img.src}`
      );
      assert.ok(
        img.alt.trim().length >= 20,
        `Alt text must be descriptive for ${property.slug}: "${img.alt}"`
      );
      const diskPath = path.join(process.cwd(), "public", img.src);
      assert.ok(fs.existsSync(diskPath), `Missing image asset on disk: ${img.src}`);
      const sizeBytes = fs.statSync(diskPath).size;
      assert.ok(
        sizeBytes <= 650 * 1024,
        `Image ${img.src} is oversized (${Math.round(sizeBytes / 1024)}KB > 650KB)`
      );
    }
  }

  // Every community must also have a unique California image
  const communityImages = new Set<string>();
  for (const community of CALIFORNIA_COMMUNITIES) {
    assert.ok(
      community.image.startsWith("/images/demo/california/"),
      `Community ${community.name} must use California demo imagery`
    );
    assert.equal(
      communityImages.has(community.image),
      false,
      `Duplicate community image: ${community.image}`
    );
    communityImages.add(community.image);
    assert.ok(
      fs.existsSync(path.join(process.cwd(), "public", community.image)),
      `Missing community image on disk: ${community.image}`
    );
  }
});

test("Filters properties by city, ZIP code, property type, price range, beds, and baths", () => {
  const byCity = filterAndSortProperties(CALIFORNIA_PROPERTIES, {
    ...DEFAULT_FILTERS,
    city: "Newport Beach",
  });
  assert.equal(byCity.length, 2);
  assert.ok(byCity.every((p) => p.city === "Newport Beach"));

  const byZip = filterAndSortProperties(CALIFORNIA_PROPERTIES, {
    ...DEFAULT_FILTERS,
    zipCode: "92627",
  });
  assert.equal(byZip.length, 1);
  assert.equal(byZip[0].city, "Costa Mesa");

  const byType = filterAndSortProperties(CALIFORNIA_PROPERTIES, {
    ...DEFAULT_FILTERS,
    propertyType: "Townhouse",
  });
  assert.equal(byType.length, 2);
  assert.ok(byType.every((p) => p.propertyType === "Townhouse"));

  const byPrice = filterAndSortProperties(CALIFORNIA_PROPERTIES, {
    ...DEFAULT_FILTERS,
    minPrice: "1500000",
    maxPrice: "2500000",
  });
  assert.ok(byPrice.length > 0);
  assert.ok(byPrice.every((p) => p.price >= 1500000 && p.price <= 2500000));

  const byBedsAndBaths = filterAndSortProperties(CALIFORNIA_PROPERTIES, {
    ...DEFAULT_FILTERS,
    minBeds: "5",
    minBaths: "5",
  });
  assert.equal(byBedsAndBaths.length, 2);
  assert.ok(byBedsAndBaths.every((p) => p.bedrooms >= 5 && p.bathrooms >= 5));
});

test("Combined filters narrow accurately and return empty state when no listing matches", () => {
  const combined = filterAndSortProperties(CALIFORNIA_PROPERTIES, {
    ...DEFAULT_FILTERS,
    city: "Irvine",
    propertyType: "Single Family Home",
    minBeds: "4",
    maxPrice: "3000000",
  });
  assert.equal(combined.length, 1);
  assert.equal(combined[0].slug, "irvine-shady-canyon-inspired-courtyard-villa");

  const empty = filterAndSortProperties(CALIFORNIA_PROPERTIES, {
    ...DEFAULT_FILTERS,
    city: "Brea",
    minPrice: "4000000",
  });
  assert.equal(empty.length, 0);
});

test("Sorting options order results deterministically", () => {
  const priceAsc = filterAndSortProperties(CALIFORNIA_PROPERTIES, {
    ...DEFAULT_FILTERS,
    sort: "price-asc",
  });
  for (let i = 1; i < priceAsc.length; i++) {
    assert.ok(priceAsc[i - 1].price <= priceAsc[i].price);
  }

  const priceDesc = filterAndSortProperties(CALIFORNIA_PROPERTIES, {
    ...DEFAULT_FILTERS,
    sort: "price-desc",
  });
  for (let i = 1; i < priceDesc.length; i++) {
    assert.ok(priceDesc[i - 1].price >= priceDesc[i].price);
  }

  const sqftDesc = filterAndSortProperties(CALIFORNIA_PROPERTIES, {
    ...DEFAULT_FILTERS,
    sort: "sqft-desc",
  });
  for (let i = 1; i < sqftDesc.length; i++) {
    assert.ok(sqftDesc[i - 1].sqft >= sqftDesc[i].sqft);
  }
});

test("Reset filters restores full catalog and clears active filter indicator", () => {
  const activeState = {
    ...DEFAULT_FILTERS,
    city: "Fullerton",
    minPrice: "1000000",
    sort: "price-asc" as const,
  };
  assert.equal(hasActiveFilters(activeState), true);
  assert.equal(hasActiveFilters(DEFAULT_FILTERS), false);

  const resetResults = filterAndSortProperties(
    CALIFORNIA_PROPERTIES,
    DEFAULT_FILTERS
  );
  assert.equal(resetResults.length, CALIFORNIA_PROPERTIES.length);
});

test("URL query parameter serialization, malformed inputs, and inverted price ranges are handled safely", () => {
  const original = {
    q: "courtyard",
    city: "Irvine",
    zipCode: "92603",
    propertyType: "Single Family Home",
    minPrice: "1500000",
    maxPrice: "3500000",
    minBeds: "4",
    minBaths: "3",
    sort: "price-desc" as const,
    favoritesOnly: true,
  };

  const params = filtersToSearchParams(original);
  const parsed = searchParamsToFilters(params);
  assert.deepEqual(parsed, original);

  // Reject negative numbers, alpha garbage, and invalid sort options
  const malformed = searchParamsToFilters(
    new URLSearchParams(
      "city=irvine&zip=92660abc&minPrice=-500&maxPrice=notanumber&beds=-3&baths=2abc&sort=invalid-sort&favorites=maybe"
    )
  );
  assert.equal(malformed.city, "Irvine");
  assert.equal(malformed.zipCode, "92660");
  assert.equal(malformed.minPrice, "");
  assert.equal(malformed.maxPrice, "");
  assert.equal(malformed.minBeds, "");
  assert.equal(malformed.minBaths, "");
  assert.equal(malformed.sort, "featured");
  assert.equal(malformed.favoritesOnly, false);

  // Inverted price range detected and yields zero matches cleanly
  const inverted = searchParamsToFilters(
    new URLSearchParams("minPrice=3500000&maxPrice=1000000")
  );
  assert.equal(isPriceRangeInverted(inverted), true);
  assert.equal(
    filterAndSortProperties(CALIFORNIA_PROPERTIES, inverted).length,
    0
  );
});

test("Property detail slug lookup and related properties work reliably", () => {
  const target = getCaliforniaPropertyBySlug(
    "newport-beach-coastal-contemporary-view-residence"
  );
  assert.ok(target);
  assert.equal(target.city, "Newport Beach");

  const missing = getCaliforniaPropertyBySlug("non-existent-demo-slug");
  assert.equal(missing, undefined);

  const related = getRelatedProperties(target, CALIFORNIA_PROPERTIES, 3);
  assert.equal(related.length, 3);
  assert.ok(related.every((r) => r.id !== target.id));
  assert.equal(related[0].city, "Newport Beach");
});

test("Regional search separates South Florida showcase queries from Southern California live demo searches", () => {
  // South Florida showcase areas never silently return unrelated California homes
  for (const [query, expectedArea, expectedAnchor] of [
    ["Brickell", "Brickell", "community-brickell"],
    ["Coral Gables", "Coral Gables", "community-coral-gables"],
    ["Aventura", "Aventura", "community-aventura"],
    ["Miami Beach", "Miami Beach", "community-miami-beach"],
  ] as const) {
    assert.ok(matchSouthFloridaShowcaseArea(query));
    const resolution = resolveHomepageSearch({
      location: query,
      propertyType: "Any Type",
      priceRange: "Any Price",
    });
    assert.equal(resolution.kind, "florida-showcase");
    if (resolution.kind === "florida-showcase") {
      assert.equal(resolution.matchedArea, expectedArea);
      assert.equal(resolution.anchorId, expectedAnchor);
    }

    // Even if entered directly into California search, Florida areas yield 0 California results
    const directCaResults = filterAndSortProperties(CALIFORNIA_PROPERTIES, {
      ...DEFAULT_FILTERS,
      q: query,
    });
    assert.equal(
      directCaResults.length,
      0,
      `Florida query "${query}" must not return California listings`
    );
  }

  // California demo cities resolve cleanly to canonical city query params with matching listings
  for (const caCity of ["Brea", "Irvine", "Costa Mesa", "Newport Beach"]) {
    const resolution = resolveHomepageSearch({
      location: caCity,
      propertyType: "Any Type",
      priceRange: "Any Price",
    });
    assert.equal(resolution.kind, "california-demo");
    if (resolution.kind === "california-demo") {
      const qs = new URL(resolution.url, "http://localhost").searchParams;
      assert.equal(qs.get("city"), caCity);
      const matched = filterAndSortProperties(
        CALIFORNIA_PROPERTIES,
        searchParamsToFilters(qs)
      );
      assert.ok(
        matched.length >= 1,
        `Expected matching California demo properties for ${caCity}`
      );
      assert.ok(matched.every((p) => p.city === caCity));
    }
  }

  // Unsupported locations are preserved in query params (never silently discarded)
  const unsupported = resolveHomepageSearch({
    location: "Austin",
    propertyType: "Any Type",
    priceRange: "Any Price",
  });
  assert.equal(unsupported.kind, "california-demo");
  if (unsupported.kind === "california-demo") {
    assert.equal(unsupported.url, "/demo/california/properties?q=Austin");
    const qs = new URL(unsupported.url, "http://localhost").searchParams;
    assert.equal(
      filterAndSortProperties(CALIFORNIA_PROPERTIES, searchParamsToFilters(qs))
        .length,
      0
    );
  }

  // ZIP + type + price mapping remains intact
  const url = mapHomepageSearchToDemoQuery({
    location: "92660",
    propertyType: "Waterfront",
    priceRange: "$2M – $5M",
  });
  assert.equal(
    url,
    "/demo/california/properties?zip=92660&type=Coastal+Residence&minPrice=2000000&maxPrice=5000000"
  );
  assert.equal(CALIFORNIA_DEMO_CONFIG.basePath, "/demo/california");
});
