# CodingSoft Technology — Real Estate Demo

Luxury real estate website demonstration built with Next.js (App Router), React 19, TypeScript, and Tailwind CSS v4.

Includes:
- **Commercial Marketing Landing Page (`/`)**: CodingSoft Technology showcase featuring South Florida visual highlights and commercial lead-generation flows.
- **Interactive Southern California Realtor Demo (`/demo/california`)**: Fictional realtor experience (**Pacific Crest Realty**) with 12 fictional Southern California demo listings, client-side search synced with URL query parameters, localStorage favorites, buyer & seller consultation simulations, and community guides.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` (landing page) or `http://localhost:3000/demo/california` (interactive demo).

## Verification & Quality Checks

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

### Portable Browser QA (`npm run qa:browser`)

The repository includes a zero-dependency headless Chromium QA runner at `tests/browser-qa.mjs` that verifies SEO directives (`robots.txt` + `noindex`), regional search consistency, browser Back/Forward/Refresh/Reset filter persistence, malformed query handling, zero-PII form simulation, and responsive overflow across `375px`–`1440px`.

**Prerequisites:**
- Node.js 22+ (native `WebSocket` and `fetch`)
- A local Google Chrome or Playwright Chromium binary (auto-detected, or set `CHROME_BIN=/path/to/chrome`)
- A running production build (`npm run build && npx next start -p 3100`)

**Usage:**

```bash
# Terminal 1 — start production server
npm run build
npx next start -p 3100

# Terminal 2 — run full browser QA suite
npm run qa:browser

# Optional: capture Desktop (1440px) and Mobile (390px) screenshots
QA_SCREENSHOT_DIR=/tmp/real-estate-qa-shots npm run qa:browser

# Optional: override target URL or Chrome binary
QA_BASE_URL=http://localhost:3000 CHROME_BIN="/path/to/chrome" npm run qa:browser
```
