import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import robots from "../app/robots";
import { DEMO_NOINDEX_ROBOTS } from "../lib/demo/seo";
import { CALIFORNIA_PROPERTIES } from "../lib/demo/regions/california/properties";

function readRepoFile(relativePath: string): string {
  return fs.readFileSync(path.join(process.cwd(), relativePath), "utf8");
}

test("SEO directives allow crawling /demo/ in robots.txt so crawlers can read page-level noindex", () => {
  const config = robots();
  const rules = Array.isArray(config.rules) ? config.rules : [config.rules];
  const wildcard = rules.find((r) => r.userAgent === "*");
  assert.ok(wildcard, "robots.ts must define a wildcard userAgent rule");

  const allows = Array.isArray(wildcard.allow)
    ? wildcard.allow
    : wildcard.allow
      ? [wildcard.allow]
      : [];
  const disallows = Array.isArray(wildcard.disallow)
    ? wildcard.disallow
    : wildcard.disallow
      ? [wildcard.disallow]
      : [];

  assert.ok(allows.includes("/"), "robots.ts must allow crawling root /");
  assert.equal(
    disallows.some((d) => d.includes("/demo")),
    false,
    "robots.ts must NOT disallow /demo/ so crawlers can discover noindex directives"
  );

  // Verify shared demo robots directive enforces strict noindex/nofollow
  assert.equal(typeof DEMO_NOINDEX_ROBOTS, "object");
  if (typeof DEMO_NOINDEX_ROBOTS === "object") {
    assert.equal(DEMO_NOINDEX_ROBOTS.index, false);
    assert.equal(DEMO_NOINDEX_ROBOTS.follow, false);
    assert.equal(DEMO_NOINDEX_ROBOTS.nocache, true);
    assert.equal(typeof DEMO_NOINDEX_ROBOTS.googleBot, "object");
    if (typeof DEMO_NOINDEX_ROBOTS.googleBot === "object") {
      assert.equal(DEMO_NOINDEX_ROBOTS.googleBot.index, false);
      assert.equal(DEMO_NOINDEX_ROBOTS.googleBot.follow, false);
    }
  }

  // Verify root layout preserves indexable production homepage
  const rootLayout = readRepoFile("app/layout.tsx");
  assert.ok(
    rootLayout.includes("index: true") && rootLayout.includes("follow: true"),
    "Root layout must keep production homepage indexable"
  );

  // Verify California layout and dynamic property page apply DEMO_NOINDEX_ROBOTS
  const caLayout = readRepoFile("app/demo/california/layout.tsx");
  const detailPage = readRepoFile("app/demo/california/properties/[slug]/page.tsx");
  assert.ok(caLayout.includes("DEMO_NOINDEX_ROBOTS"));
  assert.ok(detailPage.includes("DEMO_NOINDEX_ROBOTS"));
  assert.equal(CALIFORNIA_PROPERTIES.length, 12);

  // Confirm no sitemap includes fictional /demo/ routes
  assert.equal(
    fs.existsSync(path.join(process.cwd(), "app/sitemap.ts")),
    false,
    "Unexpected sitemap.ts found; verify /demo/ routes are excluded if added"
  );
  assert.equal(
    fs.existsSync(path.join(process.cwd(), "public/sitemap.xml")),
    false,
    "Unexpected public/sitemap.xml found; verify /demo/ routes are excluded if added"
  );
});

test("Existing homepage removes unsupported claims and preserves commercial CTAs and Florida content", () => {
  const hero = readRepoFile("components/Hero.tsx");
  const about = readRepoFile("components/AboutPreview.tsx");
  const cta = readRepoFile("components/CTASection.tsx");
  const properties = readRepoFile("components/FeaturedProperties.tsx");
  const communities = readRepoFile("components/Communities.tsx");
  const leadForm = readRepoFile("components/LeadCaptureForm.tsx");
  const searchBar = readRepoFile("components/SearchBar.tsx");
  const navbar = readRepoFile("components/Navbar.tsx");
  const footer = readRepoFile("components/Footer.tsx");

  // Unsupported claims must be removed
  assert.equal(hero.includes("500+"), false, "Hero must not include unverified 500+ claim");
  assert.equal(about.includes("500+"), false, "AboutPreview must not include unverified 500+ claim");
  assert.equal(about.includes("12+"), false, "AboutPreview must not include unverified 12+ Years claim");
  assert.equal(about.includes("98%"), false, "AboutPreview must not include unverified 98% Satisfaction claim");
  assert.equal(cta.includes("30-Day Launch"), false, "CTASection must not include unverified 30-Day Launch claim");

  // Prominent Explore Live Demo CTA links to /demo/california
  assert.ok(hero.includes('href="/demo/california"'), "Hero must link to /demo/california");
  assert.ok(hero.includes("Explore Live Demo"), "Hero must include Explore Live Demo CTA");

  // SearchBar must not open duplicate tabs via window.open
  assert.equal(searchBar.includes("window.open"), false, "SearchBar must not use window.open");
  assert.ok(searchBar.includes("resolveHomepageSearch"), "SearchBar must distinguish regional searches");

  // Existing South Florida content and commercial CodingSoft CTA flows remain preserved
  const commercialUrl = "https://www.codingsoft.tech/start-project/";
  assert.ok(properties.includes("Miami Beach"), "South Florida FeaturedProperties must be preserved");
  assert.ok(communities.includes("Coral Gables"), "South Florida Communities must be preserved");
  assert.ok(navbar.includes(commercialUrl), "Navbar commercial CTA must be preserved");
  assert.ok(hero.includes(commercialUrl), "Hero commercial CTAs must be preserved");
  assert.ok(cta.includes(commercialUrl), "CTASection commercial CTA must be preserved");
  assert.ok(leadForm.includes(commercialUrl), "LeadCaptureForm commercial CTA must be preserved");
  assert.ok(footer.includes(commercialUrl), "Footer commercial CTA must be preserved");
});

test("California demo forms never transmit personal information over network or store PII", () => {
  const demoFormFiles = [
    "components/demo/PropertyInquiryPanel.tsx",
    "components/demo/SellerValuationForm.tsx",
    "components/demo/BuyerConsultationForm.tsx",
    "components/demo/GeneralContactForm.tsx",
  ];

  for (const file of demoFormFiles) {
    const src = readRepoFile(file);
    assert.equal(/\bfetch\s*\(/.test(src), false, `${file} must not call fetch()`);
    assert.equal(/XMLHttpRequest/.test(src), false, `${file} must not use XMLHttpRequest`);
    assert.equal(/sendBeacon/.test(src), false, `${file} must not call sendBeacon`);
    assert.equal(/localStorage/.test(src), false, `${file} must not store form PII in localStorage`);
    assert.equal(/sessionStorage/.test(src), false, `${file} must not store form PII in sessionStorage`);
  }
});

test("Demo branding excludes prohibited names and portable browser QA script avoids hardcoded user paths", () => {
  const caConfig = readRepoFile("lib/demo/regions/california/config.ts");
  assert.ok(
    caConfig.includes("Interactive Real Estate Demo by CodingSoft Technology"),
    "Must include discreet CodingSoft demo banner copy"
  );
  assert.ok(
    caConfig.includes("Get a Website Like This"),
    "Must include separate Get a Website Like This CTA"
  );

  const filesToAudit = [
    "lib/demo/regions/california/config.ts",
    "lib/demo/regions/california/properties.ts",
    "lib/demo/regions/california/communities.ts",
    "app/demo/california/about/page.tsx",
    "app/demo/california/page.tsx",
  ];
  for (const file of filesToAudit) {
    const content = readRepoFile(file).toLowerCase();
    assert.equal(content.includes("adrienne"), false, `${file} must not reference Adrienne`);
    assert.equal(content.includes("kennedy"), false, `${file} must not reference Kennedy`);
    assert.equal(content.includes("carito"), false, `${file} must not reference Carito`);
  }

  const browserQa = readRepoFile("tests/browser-qa.mjs");
  assert.equal(
    /\/Users\/[a-zA-Z0-9._-]+/.test(browserQa),
    false,
    "tests/browser-qa.mjs must not contain hardcoded macOS user home paths"
  );
  assert.equal(
    /\/home\/[a-zA-Z0-9._-]+/.test(browserQa),
    false,
    "tests/browser-qa.mjs must not contain hardcoded Linux user home paths"
  );
  assert.equal(
    /C:\\Users\\/i.test(browserQa),
    false,
    "tests/browser-qa.mjs must not contain hardcoded Windows user home paths"
  );
});
