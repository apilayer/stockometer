import { BASE_PATH } from "./basePath";

/**
 * Canonical facts about this page: the address crawlers and share links use.
 * Origin from NEXT_PUBLIC_SITE_ORIGIN, path from NEXT_PUBLIC_BASE_PATH. Locally the base path is empty, so the
 * path falls back to the production one and the canonical still points at the live page.
 */
const DEFAULT_ORIGIN = "https://apilayer.com";
const DEFAULT_PATH = "/devtools/stockometer";

export const SITE = {
  name: "StockoMeter",
  origin: (process.env.NEXT_PUBLIC_SITE_ORIGIN || DEFAULT_ORIGIN).replace(/\/$/, ""),
  publicPath: BASE_PATH || DEFAULT_PATH,
  tagline: "Live stock prices, movers and market data",
  description:
    "Live stock prices, top gainers and losers, indices, sectors and price history for thousands of tickers. A free stock market dashboard, powered by Marketstack.",
  locale: "en_US",
} as const;

export const SITE_URL = `${SITE.origin}${SITE.publicPath}`;

/** Absolute canonical URL for a page of the tool: the clean URL, no trailing slash, no query string. */
export function canonicalUrl(path = ""): string {
  return `${SITE_URL}${path}`;
}
