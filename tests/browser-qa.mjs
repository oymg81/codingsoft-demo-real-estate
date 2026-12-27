#!/usr/bin/env node
/**
 * Portable Browser QA Runner (Zero external npm dependencies)
 *
 * Launches a local Chrome/Chromium binary in headless mode via Chrome DevTools
 * Protocol (CDP) using Node's native WebSocket & fetch APIs, then verifies:
 * - SEO metadata & robots.txt consistency across production and all demo routes
 * - Regional search consistency (South Florida showcase vs Southern California demo)
 * - 12-step browser Back/Forward/Refresh/Reset filter persistence journey
 * - Malformed query parameters & inverted price range handling
 * - Local favorites persistence, gallery controls, form validation & zero PII POSTs
 * - Zero console/page errors, zero broken images, and zero horizontal overflow
 *   across 375, 390, 430, 768, 1024, and 1440px viewports.
 *
 * Environment variables:
 * - QA_BASE_URL: Target server URL (default: http://localhost:3100)
 * - CHROME_BIN: Explicit path to Chrome/Chromium executable (auto-detected if omitted)
 * - QA_SCREENSHOT_DIR: Optional directory to save Desktop & Mobile PNG screenshots
 */

import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const BASE_URL = (process.env.QA_BASE_URL || "http://localhost:3100").replace(
  /\/+$/,
  ""
);
const SCREENSHOT_DIR = process.env.QA_SCREENSHOT_DIR
  ? path.resolve(process.env.QA_SCREENSHOT_DIR)
  : null;

const PROPERTY_SLUGS = [
  "newport-beach-coastal-contemporary-view-residence",
  "irvine-shady-canyon-inspired-courtyard-villa",
  "costa-mesa-eastside-architectural-modern-farmhouse",
  "huntington-beach-pacific-breeze-coastal-retreat",
  "yorba-linda-hillsview-equestrian-canyon-estate",
  "anaheim-hills-canyon-rim-sunset-view-home",
  "fullerton-sunny-hills-spanish-revival-residence",
  "newport-beach-harbor-breeze-bayfront-condo",
  "irvine-great-park-modern-terrace-townhome",
  "brea-olinda-ranch-contemporary-townhome",
  "la-mirada-creek-park-midcentury-courtyard-home",
  "corona-foothill-estates-resort-style-residence",
];

function findChromeBinary() {
  if (process.env.CHROME_BIN && fs.existsSync(process.env.CHROME_BIN)) {
    return process.env.CHROME_BIN;
  }

  const home = os.homedir();
  const playwrightCacheRoots = [
    path.join(home, "Library", "Caches", "ms-playwright"),
    path.join(home, ".cache", "ms-playwright"),
    path.join(process.env.LOCALAPPDATA || "", "ms-playwright"),
  ];

  for (const cacheRoot of playwrightCacheRoots) {
    if (!cacheRoot || !fs.existsSync(cacheRoot)) continue;
    const dirs = fs
      .readdirSync(cacheRoot)
      .filter((d) => d.startsWith("chromium-"))
      .sort()
      .reverse();

    for (const dir of dirs) {
      const candidates = [
        path.join(
          cacheRoot,
          dir,
          "chrome-mac-arm64",
          "Google Chrome for Testing.app",
          "Contents",
          "MacOS",
          "Google Chrome for Testing"
        ),
        path.join(
          cacheRoot,
          dir,
          "chrome-mac",
          "Chromium.app",
          "Contents",
          "MacOS",
          "Chromium"
        ),
        path.join(cacheRoot, dir, "chrome-linux", "chrome"),
        path.join(cacheRoot, dir, "chrome-win", "chrome.exe"),
      ];
      for (const candidate of candidates) {
        if (fs.existsSync(candidate)) return candidate;
      }
    }
  }

  const systemCandidates = [
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
    "/usr/bin/google-chrome",
    "/usr/bin/google-chrome-stable",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
  ];

  for (const candidate of systemCandidates) {
    if (fs.existsSync(candidate)) return candidate;
  }

  throw new Error(
    "No Chrome/Chromium binary found. Install Google Chrome or Playwright Chromium, or set CHROME_BIN=/path/to/chrome."
  );
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

class CDPClient {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.nextId = 1;
    this.pending = new Map();
    this.listeners = new Map();
  }

  async connect() {
    this.ws = new WebSocket(this.wsUrl);
    await new Promise((resolve, reject) => {
      this.ws.addEventListener("open", resolve, { once: true });
      this.ws.addEventListener("error", reject, { once: true });
    });
    this.ws.addEventListener("message", (event) => {
      const msg = JSON.parse(event.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
      } else if (msg.method) {
        const handlers = this.listeners.get(msg.method) || [];
        for (const fn of handlers) fn(msg.params);
      }
    });
  }

  on(method, fn) {
    if (!this.listeners.has(method)) this.listeners.set(method, []);
    this.listeners.get(method).push(fn);
  }

  send(method, params = {}) {
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async evaluate(expression) {
    const res = await this.send("Runtime.evaluate", {
      expression,
      awaitPromise: true,
      returnByValue: true,
    });
    if (res.exceptionDetails) {
      throw new Error(
        res.exceptionDetails.exception?.description ||
          res.exceptionDetails.text ||
          "Evaluation failed"
      );
    }
    return res.result?.value;
  }

  async setViewport(width, height, mobile = false) {
    await this.send("Emulation.setDeviceMetricsOverride", {
      width,
      height,
      deviceScaleFactor: mobile ? 2 : 1,
      mobile,
    });
  }

  async navigate(url) {
    const loadPromise = new Promise((resolve) => {
      const handler = () => {
        const list = this.listeners.get("Page.loadEventFired") || [];
        this.listeners.set(
          "Page.loadEventFired",
          list.filter((h) => h !== handler)
        );
        resolve();
      };
      this.on("Page.loadEventFired", handler);
    });
    await this.send("Page.navigate", { url });
    await Promise.race([loadPromise, sleep(8000)]);
    await sleep(500);
  }

  async reload() {
    const loadPromise = new Promise((resolve) => {
      const handler = () => {
        const list = this.listeners.get("Page.loadEventFired") || [];
        this.listeners.set(
          "Page.loadEventFired",
          list.filter((h) => h !== handler)
        );
        resolve();
      };
      this.on("Page.loadEventFired", handler);
    });
    await this.send("Page.reload", {});
    await Promise.race([loadPromise, sleep(8000)]);
    await sleep(500);
  }

  async screenshot(filename) {
    if (!SCREENSHOT_DIR) return null;
    fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
    const res = await this.send("Page.captureScreenshot", {
      format: "png",
      captureBeyondViewport: false,
    });
    const outPath = path.join(SCREENSHOT_DIR, filename);
    fs.writeFileSync(outPath, Buffer.from(res.data, "base64"));
    return outPath;
  }

  close() {
    this.ws?.close();
  }
}

async function waitForDevToolsPort(stderrBuffer) {
  for (let i = 0; i < 60; i++) {
    const match = stderrBuffer.text.match(
      /ws:\/\/127\.0\.0\.1:(\d+)\/devtools\/browser\/[^\s]+/
    );
    if (match) return Number(match[1]);
    await sleep(150);
  }
  throw new Error(
    `Timed out waiting for Chrome DevTools port.\n${stderrBuffer.text}`
  );
}

const chromeBin = findChromeBinary();
const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "codingsoft-qa-"));
const chromeProc = spawn(
  chromeBin,
  [
    "--headless=new",
    "--disable-gpu",
    "--no-sandbox",
    "--remote-debugging-port=0",
    `--user-data-dir=${userDataDir}`,
    "--window-size=1440,900",
    "about:blank",
  ],
  { stdio: ["ignore", "pipe", "pipe"] }
);

const stderrBuffer = { text: "" };
chromeProc.stderr.on("data", (chunk) => {
  stderrBuffer.text += chunk.toString();
});

let client;
const report = {
  baseUrl: BASE_URL,
  consoleErrors: [],
  pageErrors: [],
  brokenImages: [],
  seoChecks: [],
  regionalSearchChecks: [],
  historyAndFilterChecks: [],
  functionalChecks: [],
  overflowChecks: [],
  formPiiRequests: [],
  screenshots: [],
};

try {
  // Confirm target server responds before launching checks
  const healthRes = await fetch(`${BASE_URL}/`);
  if (!healthRes.ok) {
    throw new Error(`Target server ${BASE_URL} returned HTTP ${healthRes.status}`);
  }

  const port = await waitForDevToolsPort(stderrBuffer);
  const targets = await fetch(`http://127.0.0.1:${port}/json/list`).then((r) =>
    r.json()
  );
  const pageTarget = targets.find((t) => t.type === "page");
  if (!pageTarget) throw new Error("No Chrome page target found");

  client = new CDPClient(pageTarget.webSocketDebuggerUrl);
  await client.connect();
  await client.send("Page.enable");
  await client.send("Runtime.enable");
  await client.send("Network.enable");

  let captureFormRequests = false;
  client.on("Runtime.consoleAPICalled", (params) => {
    if (params.type === "error") {
      report.consoleErrors.push(
        params.args.map((a) => a.value ?? a.description ?? "").join(" ")
      );
    }
  });
  client.on("Runtime.exceptionThrown", (params) => {
    report.pageErrors.push(
      params.exceptionDetails.exception?.description ||
        params.exceptionDetails.text
    );
  });
  client.on("Network.requestWillBeSent", (params) => {
    if (captureFormRequests && params.request.method !== "GET") {
      report.formPiiRequests.push({
        method: params.request.method,
        url: params.request.url,
        postData: params.request.postData || null,
      });
    }
  });

  // ── 1. SEO & Robots Verification (including ALL 12 dynamic property pages) ──
  const robotsTxt = await fetch(`${BASE_URL}/robots.txt`).then((r) => r.text());
  report.seoChecks.push({
    route: "/robots.txt",
    pass:
      robotsTxt.includes("Allow: /") && !robotsTxt.includes("Disallow: /demo/"),
    detail: robotsTxt.trim().replace(/\n/g, " | "),
  });

  const allSeoRoutes = [
    "/",
    "/demo/california",
    "/demo/california/properties",
    "/demo/california/buy",
    "/demo/california/sell",
    "/demo/california/communities",
    "/demo/california/about",
    "/demo/california/contact",
    ...PROPERTY_SLUGS.map((slug) => `/demo/california/properties/${slug}`),
  ];

  for (const route of allSeoRoutes) {
    const html = await fetch(`${BASE_URL}${route}`).then((r) => r.text());
    const robotsMatches = [
      ...html.matchAll(
        /<meta[^>]+name=["'](robots|googlebot)["'][^>]+content=["']([^"']+)["']/gi
      ),
    ].map((m) => `${m[1].toLowerCase()}=${m[2]}`);
    const hasNoindex = robotsMatches.some(
      (entry) => entry.includes("noindex") && entry.includes("nofollow")
    );
    const hasIndex = robotsMatches.some(
      (entry) =>
        entry.startsWith("robots=") &&
        entry.includes("index") &&
        !entry.includes("noindex")
    );
    const hasJsonLd = /application\/ld\+json/i.test(html);
    const hasCanonical = /rel=["']canonical["']/i.test(html);

    if (route === "/") {
      report.seoChecks.push({
        route,
        pass: hasIndex && !hasNoindex,
        detail: robotsMatches.join("; "),
      });
    } else {
      report.seoChecks.push({
        route,
        pass: hasNoindex && !hasJsonLd && !hasCanonical,
        detail: `${robotsMatches.join("; ")} | jsonLd=${hasJsonLd} | canonical=${hasCanonical}`,
      });
    }
  }

  // ── 2. Desktop Page Walkthrough, Image Verification & Screenshots ──
  const CORE_ROUTES = [
    "/",
    "/demo/california",
    "/demo/california/properties",
    `/demo/california/properties/${PROPERTY_SLUGS[0]}`,
    "/demo/california/buy",
    "/demo/california/sell",
    "/demo/california/communities",
    "/demo/california/about",
    "/demo/california/contact",
  ];

  await client.setViewport(1440, 900, false);
  for (const route of CORE_ROUTES) {
    await client.navigate(`${BASE_URL}${route}`);
    await client.evaluate(`(async () => {
      for (let y = 0; y <= document.body.scrollHeight; y += 500) {
        window.scrollTo({ top: y, behavior: 'instant' });
        await new Promise(r => setTimeout(r, 100));
      }
      const imgs = Array.from(document.querySelectorAll('img'));
      await Promise.all(
        imgs.map((img) => {
          if (img.complete && img.naturalWidth > 0) return Promise.resolve();
          return new Promise((resolve) => {
            const timer = setTimeout(resolve, 4000);
            img.addEventListener('load', () => { clearTimeout(timer); resolve(); }, { once: true });
            img.addEventListener('error', () => { clearTimeout(timer); resolve(); }, { once: true });
          });
        })
      );
      window.scrollTo({ top: 0, behavior: 'instant' });
      await new Promise(r => setTimeout(r, 200));
    })()`);

    const info = await client.evaluate(`(() => {
      const imgs = Array.from(document.querySelectorAll('img'));
      const broken = imgs
        .filter((img) => !img.complete || img.naturalWidth === 0)
        .map((img) => img.getAttribute('src'));
      return {
        h1: document.querySelector('h1')?.textContent?.trim() || '',
        broken,
        has500Claim: document.body.innerText.includes('500+'),
        hasLiveDemoLink: Boolean(document.querySelector('a[href="/demo/california"]')),
      };
    })()`);

    if (info.broken.length > 0) {
      report.brokenImages.push({ route, broken: info.broken });
    }

    if (route === "/") {
      report.functionalChecks.push({
        name: "Homepage removes unsupported 500+ claims and exposes Explore Live Demo CTA",
        pass: !info.has500Claim && info.hasLiveDemoLink,
        detail: `h1="${info.h1}", has500Claim=${info.has500Claim}`,
      });
      const shot = await client.screenshot("desktop-homepage.png");
      if (shot) report.screenshots.push(shot);
    } else if (route === "/demo/california") {
      const shot = await client.screenshot("desktop-ca-home.png");
      if (shot) report.screenshots.push(shot);
    } else if (route === "/demo/california/properties") {
      const shot = await client.screenshot("desktop-ca-properties.png");
      if (shot) report.screenshots.push(shot);
    } else if (route === `/demo/california/properties/${PROPERTY_SLUGS[0]}`) {
      const shot = await client.screenshot("desktop-ca-detail.png");
      if (shot) report.screenshots.push(shot);
    } else if (route === "/demo/california/buy") {
      const shot = await client.screenshot("desktop-ca-buy.png");
      if (shot) report.screenshots.push(shot);
    } else if (route === "/demo/california/sell") {
      const shot = await client.screenshot("desktop-ca-sell.png");
      if (shot) report.screenshots.push(shot);
    }
  }

  // ── 3. Regional Search Consistency (All 8 Required Cities) ──
  const floridaCities = ["Brickell", "Coral Gables", "Aventura", "Miami Beach"];
  for (const city of floridaCities) {
    await client.navigate(`${BASE_URL}/`);
    await client.evaluate(`(() => {
      const input = document.getElementById('search-location');
      const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
      setter.call(input, ${JSON.stringify(city)});
      input.dispatchEvent(new Event('input', { bubbles: true }));
      document.getElementById('search-submit').click();
    })()`);
    await sleep(300);
    const result = await client.evaluate(`({
      pathname: window.location.pathname,
      notice: document.querySelector('[data-testid="florida-search-notice"]')?.textContent?.trim() || ''
    })`);
    report.regionalSearchChecks.push({
      query: city,
      pass: result.pathname === "/" && result.notice.includes(city),
      detail: `pathname="${result.pathname}", noticeShown=${Boolean(result.notice)}`,
    });
  }

  const californiaCities = ["Brea", "Irvine", "Costa Mesa", "Newport Beach"];
  for (const city of californiaCities) {
    await client.navigate(`${BASE_URL}/`);
    await client.evaluate(`(() => {
      const input = document.getElementById('search-location');
      const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
      setter.call(input, ${JSON.stringify(city)});
      input.dispatchEvent(new Event('input', { bubbles: true }));
      document.getElementById('search-submit').click();
    })()`);
    await sleep(700);
    const result = await client.evaluate(`({
      href: window.location.href,
      cityValue: document.getElementById('filter-city')?.value || '',
      countText: document.querySelector('[data-testid="results-count"]')?.textContent?.trim() || '',
      cards: document.querySelectorAll('[data-testid="properties-grid"] article').length
    })`);
    report.regionalSearchChecks.push({
      query: city,
      pass:
        result.href.includes("/demo/california/properties") &&
        result.cityValue === city &&
        result.cards >= 1,
      detail: `url=${result.href}, citySelect="${result.cityValue}", cards=${result.cards}`,
    });
  }

  // ── 4. 12-Step Browser History (Back / Forward / Refresh / Reset) Journey ──
  await client.navigate(`${BASE_URL}/demo/california/properties`);
  await client.evaluate(`(() => {
    const setSelect = (id, val) => {
      const el = document.getElementById(id);
      const setter = Object.getOwnPropertyDescriptor(window.HTMLSelectElement.prototype, 'value').set;
      setter.call(el, val);
      el.dispatchEvent(new Event('change', { bubbles: true }));
    };
    setSelect('filter-city', 'Newport Beach');
    setSelect('filter-min-price', '1500000');
    setSelect('filter-max-price', '5000000');
    setSelect('filter-beds', '2');
    setSelect('filter-baths', '2');
    setSelect('filter-sort', 'price-asc');
  })()`);
  await sleep(400);

  const filteredSnapshot = await client.evaluate(`({
    search: window.location.search,
    firstPrice: document.querySelector('[data-testid="properties-grid"] article p')?.textContent?.trim() || '',
    count: document.querySelectorAll('[data-testid="properties-grid"] article').length
  })`);
  report.historyAndFilterChecks.push({
    step: "Apply city, price range, beds, baths, and price-asc sort",
    pass:
      filteredSnapshot.search.includes("city=Newport+Beach") &&
      filteredSnapshot.search.includes("minPrice=1500000") &&
      filteredSnapshot.search.includes("maxPrice=5000000") &&
      filteredSnapshot.search.includes("beds=2") &&
      filteredSnapshot.search.includes("baths=2") &&
      filteredSnapshot.search.includes("sort=price-asc") &&
      filteredSnapshot.count === 2 &&
      filteredSnapshot.firstPrice === "$1,695,000",
    detail: JSON.stringify(filteredSnapshot),
  });

  // Step 6: Open property detail page via Link click
  await client.evaluate(`(() => {
    const link = document.querySelector('[data-testid="properties-grid"] article h3 a');
    link?.click();
  })()`);
  await sleep(800);
  const detailPath = await client.evaluate(`window.location.pathname`);
  report.historyAndFilterChecks.push({
    step: "Open property detail page from filtered results",
    pass: detailPath.startsWith("/demo/california/properties/"),
    detail: detailPath,
  });

  // Step 7 & 8: Browser Back -> verify filters, results, and sorting restored
  await client.evaluate(`window.history.back()`);
  await sleep(800);
  const afterBack = await client.evaluate(`({
    pathname: window.location.pathname,
    search: window.location.search,
    city: document.getElementById('filter-city')?.value || '',
    minPrice: document.getElementById('filter-min-price')?.value || '',
    maxPrice: document.getElementById('filter-max-price')?.value || '',
    beds: document.getElementById('filter-beds')?.value || '',
    baths: document.getElementById('filter-baths')?.value || '',
    sort: document.getElementById('filter-sort')?.value || '',
    count: document.querySelectorAll('[data-testid="properties-grid"] article').length,
    firstPrice: document.querySelector('[data-testid="properties-grid"] article p')?.textContent?.trim() || ''
  })`);
  report.historyAndFilterChecks.push({
    step: "Browser Back restores filters, sorting, URL, and results",
    pass:
      afterBack.pathname === "/demo/california/properties" &&
      afterBack.city === "Newport Beach" &&
      afterBack.minPrice === "1500000" &&
      afterBack.maxPrice === "5000000" &&
      afterBack.beds === "2" &&
      afterBack.baths === "2" &&
      afterBack.sort === "price-asc" &&
      afterBack.count === 2 &&
      afterBack.firstPrice === "$1,695,000",
    detail: JSON.stringify(afterBack),
  });

  // Step 9: Browser Forward -> returns to property detail
  await client.evaluate(`window.history.forward()`);
  await sleep(800);
  const afterForwardPath = await client.evaluate(`window.location.pathname`);
  report.historyAndFilterChecks.push({
    step: "Browser Forward returns to property detail page",
    pass: afterForwardPath === detailPath,
    detail: afterForwardPath,
  });

  // Step 10: Return to results and full Refresh
  await client.evaluate(`window.history.back()`);
  await sleep(800);
  await client.reload();
  const afterReload = await client.evaluate(`({
    search: window.location.search,
    city: document.getElementById('filter-city')?.value || '',
    sort: document.getElementById('filter-sort')?.value || '',
    count: document.querySelectorAll('[data-testid="properties-grid"] article').length,
    firstPrice: document.querySelector('[data-testid="properties-grid"] article p')?.textContent?.trim() || ''
  })`);
  report.historyAndFilterChecks.push({
    step: "Reload preserves filtered URL, UI controls, and sorted results",
    pass:
      afterReload.city === "Newport Beach" &&
      afterReload.sort === "price-asc" &&
      afterReload.count === 2 &&
      afterReload.firstPrice === "$1,695,000",
    detail: JSON.stringify(afterReload),
  });

  // Step 11 & 12: Reset Filters -> URL and UI synchronized
  await client.evaluate(`document.getElementById('reset-filters-btn')?.click()`);
  await sleep(400);
  const afterReset = await client.evaluate(`({
    search: window.location.search,
    city: document.getElementById('filter-city')?.value || '',
    sort: document.getElementById('filter-sort')?.value || '',
    count: document.querySelectorAll('[data-testid="properties-grid"] article').length
  })`);
  report.historyAndFilterChecks.push({
    step: "Reset Filters clears URL query and synchronizes all UI controls to 12 listings",
    pass:
      afterReset.search === "" &&
      afterReset.city === "" &&
      afterReset.sort === "featured" &&
      afterReset.count === 12,
    detail: JSON.stringify(afterReset),
  });

  // Malformed query parameters & inverted price range test
  await client.navigate(
    `${BASE_URL}/demo/california/properties?minPrice=3500000&maxPrice=1000000&beds=-3&baths=abc&sort=invalid&zip=92660xyz`
  );
  const malformedState = await client.evaluate(`({
    hasInvalidNotice: Boolean(document.querySelector('[data-testid="invalid-price-range-notice"]')),
    hasEmptyState: Boolean(document.querySelector('[data-testid="empty-results-state"]')),
    beds: document.getElementById('filter-beds')?.value || '',
    baths: document.getElementById('filter-baths')?.value || '',
    sort: document.getElementById('filter-sort')?.value || '',
    zip: document.getElementById('filter-zip')?.value || ''
  })`);
  report.historyAndFilterChecks.push({
    step: "Malformed query params and inverted price range handled gracefully",
    pass:
      malformedState.hasInvalidNotice &&
      malformedState.hasEmptyState &&
      malformedState.beds === "" &&
      malformedState.baths === "" &&
      malformedState.sort === "featured" &&
      malformedState.zip === "92660",
    detail: JSON.stringify(malformedState),
  });

  // ── 5. Favorites, Gallery, and Zero-PII Demo Forms ──
  await client.navigate(`${BASE_URL}/demo/california/properties`);
  await client.evaluate(
    `document.querySelector('button[aria-label*="Save"][aria-label*="favorites"]')?.click()`
  );
  await sleep(250);
  await client.reload();
  const persistedFavCount = await client.evaluate(
    `document.querySelector('[data-testid="nav-favorites-count"]')?.textContent?.trim()`
  );
  report.functionalChecks.push({
    name: "Favorites persist across full page refresh",
    pass: persistedFavCount === "1",
    detail: `navCount=${persistedFavCount}`,
  });

  // Property Detail Gallery & Tour Form
  await client.navigate(
    `${BASE_URL}/demo/california/properties/${PROPERTY_SLUGS[0]}`
  );
  await client.evaluate(
    `document.querySelector('[aria-label="Next property photo"]')?.click()`
  );
  await sleep(150);
  const galleryOk = await client.evaluate(
    `document.body.innerText.includes('2 / 4')`
  );
  await client.evaluate(
    `document.querySelector('[data-testid="property-inquiry-submit"]')?.click()`
  );
  await sleep(150);
  const tourValidationOk = await client.evaluate(
    `Boolean(document.getElementById('inquiry-name-error'))`
  );
  captureFormRequests = true;
  await client.evaluate(`(() => {
    const fill = (id, val) => {
      const el = document.getElementById(id);
      const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
      setter.call(el, val);
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
    };
    fill('inquiry-name', 'Alex Morgan');
    fill('inquiry-email', 'alex@example.com');
    fill('inquiry-date', '2027-01-20');
    document.querySelector('[data-testid="property-inquiry-submit"]').click();
  })()`);
  await sleep(300);
  captureFormRequests = false;
  const tourSimulatedOk = await client.evaluate(
    `Boolean(document.querySelector('[data-testid="demo-submission-confirmation"]'))`
  );
  report.functionalChecks.push({
    name: "Property detail gallery, validation, and zero-PII simulated tour submission",
    pass: galleryOk && tourValidationOk && tourSimulatedOk,
    detail: `galleryOk=${galleryOk}, validationOk=${tourValidationOk}, simulatedOk=${tourSimulatedOk}`,
  });

  // Seller Valuation Form
  await client.navigate(`${BASE_URL}/demo/california/sell`);
  const sellerH1 = await client.evaluate(
    `document.querySelector('h1')?.textContent?.trim()`
  );
  await client.evaluate(
    `document.querySelector('[data-testid="seller-form-submit"]')?.click()`
  );
  await sleep(150);
  const sellerValidationOk = await client.evaluate(
    `Boolean(document.getElementById('seller-address-error'))`
  );
  captureFormRequests = true;
  await client.evaluate(`(() => {
    const fillInput = (id, val) => {
      const el = document.getElementById(id);
      const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
      setter.call(el, val);
      el.dispatchEvent(new Event('input', { bubbles: true }));
    };
    const fillSelect = (id, val) => {
      const el = document.getElementById(id);
      const setter = Object.getOwnPropertyDescriptor(window.HTMLSelectElement.prototype, 'value').set;
      setter.call(el, val);
      el.dispatchEvent(new Event('change', { bubbles: true }));
    };
    fillInput('seller-address', '1420 Vista del Mar Terrace, Newport Beach, CA');
    fillSelect('seller-property-type', 'Coastal Residence');
    fillSelect('seller-bedrooms', '4');
    fillSelect('seller-bathrooms', '3.5');
    fillSelect('seller-timeline', '1 – 3 Months');
    fillInput('seller-name', 'Jordan Taylor');
    fillInput('seller-email', 'jordan@example.com');
    fillInput('seller-phone', '(949) 555-0123');
    document.querySelector('[data-testid="seller-form-submit"]').click();
  })()`);
  await sleep(300);
  captureFormRequests = false;
  const sellerSimulatedOk = await client.evaluate(
    `document.querySelector('[data-testid="demo-submission-confirmation"]')?.textContent?.includes('Comparative Market Analysis') || false`
  );
  report.functionalChecks.push({
    name: "Seller form validates and simulates CMA consultation without fabricated estimate",
    pass:
      sellerH1 === "What's Your Home Worth?" &&
      sellerValidationOk &&
      sellerSimulatedOk,
    detail: `h1="${sellerH1}", validationOk=${sellerValidationOk}, simulatedOk=${sellerSimulatedOk}`,
  });

  // Buyer Consultation Form
  await client.navigate(`${BASE_URL}/demo/california/buy`);
  await client.evaluate(
    `document.querySelector('[data-testid="buyer-form-submit"]')?.click()`
  );
  await sleep(150);
  const buyerValidationOk = await client.evaluate(
    `Boolean(document.getElementById('buyer-cities-error'))`
  );
  captureFormRequests = true;
  await client.evaluate(`(() => {
    document.getElementById('buyer-city-irvine')?.click();
    const fillInput = (id, val) => {
      const el = document.getElementById(id);
      const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
      setter.call(el, val);
      el.dispatchEvent(new Event('input', { bubbles: true }));
    };
    const fillSelect = (id, val) => {
      const el = document.getElementById(id);
      const setter = Object.getOwnPropertyDescriptor(window.HTMLSelectElement.prototype, 'value').set;
      setter.call(el, val);
      el.dispatchEvent(new Event('change', { bubbles: true }));
    };
    fillSelect('buyer-budget', '$1,500,000 – $2,500,000');
    fillSelect('buyer-type', 'Single Family Home');
    fillSelect('buyer-timeline', '1 – 3 Months');
    fillSelect('buyer-bedrooms', '4+');
    fillSelect('buyer-bathrooms', '3+');
    fillInput('buyer-name', 'Casey Rivera');
    fillInput('buyer-email', 'casey@example.com');
    fillInput('buyer-phone', '(714) 555-0184');
    document.querySelector('[data-testid="buyer-form-submit"]').click();
  })()`);
  await sleep(300);
  captureFormRequests = false;
  const buyerSimulatedOk = await client.evaluate(
    `Boolean(document.querySelector('[data-testid="demo-submission-confirmation"]'))`
  );
  report.functionalChecks.push({
    name: "Buyer consultation form validates and simulates submission",
    pass: buyerValidationOk && buyerSimulatedOk,
    detail: `validationOk=${buyerValidationOk}, simulatedOk=${buyerSimulatedOk}`,
  });

  // ── 6. Responsive Overflow Audit & Mobile Screenshots (375..1440px) ──
  const BREAKPOINTS = [375, 390, 430, 768, 1024, 1440];
  const RESPONSIVE_ROUTES = [
    "/",
    "/demo/california",
    "/demo/california/properties",
    `/demo/california/properties/${PROPERTY_SLUGS[0]}`,
    "/demo/california/buy",
    "/demo/california/sell",
  ];

  for (const width of BREAKPOINTS) {
    const isMobile = width < 768;
    const height = isMobile ? 844 : 900;
    await client.setViewport(width, height, isMobile);
    for (const route of RESPONSIVE_ROUTES) {
      await client.navigate(`${BASE_URL}${route}`);
      await client.evaluate(`window.scrollTo({ top: 0, behavior: 'instant' })`);
      await sleep(150);
      const metrics = await client.evaluate(`({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth
      })`);
      report.overflowChecks.push({
        width,
        route,
        scrollWidth: metrics.scrollWidth,
        innerWidth: metrics.innerWidth,
        overflow: metrics.scrollWidth > metrics.innerWidth,
      });

      if (width === 390) {
        const map = {
          "/": "mobile-homepage.png",
          "/demo/california": "mobile-ca-home.png",
          "/demo/california/properties": "mobile-ca-properties.png",
          [`/demo/california/properties/${PROPERTY_SLUGS[0]}`]:
            "mobile-ca-detail.png",
          "/demo/california/buy": "mobile-ca-buy.png",
          "/demo/california/sell": "mobile-ca-sell.png",
        };
        if (map[route]) {
          const shot = await client.screenshot(map[route]);
          if (shot) report.screenshots.push(shot);
        }
      }
    }
  }

  const allPassed =
    report.consoleErrors.length === 0 &&
    report.pageErrors.length === 0 &&
    report.brokenImages.length === 0 &&
    report.formPiiRequests.length === 0 &&
    report.seoChecks.every((c) => c.pass) &&
    report.regionalSearchChecks.every((c) => c.pass) &&
    report.historyAndFilterChecks.every((c) => c.pass) &&
    report.functionalChecks.every((c) => c.pass) &&
    report.overflowChecks.every((c) => !c.overflow);

  console.log(JSON.stringify({ passed: allPassed, ...report }, null, 2));
  if (!allPassed) {
    process.exitCode = 1;
  }
} finally {
  client?.close();
  chromeProc.kill("SIGKILL");
  await sleep(300);
  try {
    fs.rmSync(userDataDir, { recursive: true, force: true });
  } catch {
    // Ignore temp directory cleanup races on macOS
  }
}
