import type { Metadata } from "next";

/**
 * Shared robots directive for all fictional regional demonstration routes.
 * Note: robots.txt intentionally allows crawling of /demo/ so search engines
 * can fetch these pages and honor the page-level noindex directive.
 */
export const DEMO_NOINDEX_ROBOTS: NonNullable<Metadata["robots"]> = {
  index: false,
  follow: false,
  nocache: true,
  googleBot: {
    index: false,
    follow: false,
    noimageindex: true,
  },
};
