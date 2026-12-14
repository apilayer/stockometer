"use client";

import { useState } from "react";
import { assetPath } from "@/lib/assets";
import { LOCAL_LOGOS } from "@/lib/logos";
import { STOCKS_BY_SYMBOL } from "@/lib/stocks";

/**
 * A company logo served from public/logos/{domain}.png (downloaded once by
 * scripts/fetch-logos.mjs). Tickers without a logo on disk show the symbol in a
 * grey circle instead of a broken image.
 */
export function TickerIcon({
  symbol,
  size = 32,
  domain,
}: {
  symbol: string;
  size?: number;
  domain?: string;
}) {
  const meta = STOCKS_BY_SYMBOL[symbol];
  const resolvedDomain = domain ?? meta?.domain;
  const [failed, setFailed] = useState<string | null>(null);

  if (resolvedDomain && LOCAL_LOGOS.has(resolvedDomain) && failed !== resolvedDomain) {
    return (
      <div
        className="grid shrink-0 place-items-center overflow-hidden rounded-full bg-white"
        style={{ width: size, height: size }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- small static file, no optimisation needed */}
        <img
          src={assetPath(`/logos/${resolvedDomain}.png`)}
          alt={`${meta?.name ?? symbol} logo`}
          width={size}
          height={size}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(resolvedDomain)}
          className="h-full w-full rounded-full object-contain"
        />
      </div>
    );
  }

  return (
    <div
      className="grid shrink-0 place-items-center rounded-full bg-neutral-200 font-semibold text-neutral-700"
      style={{
        width: size,
        height: size,
        fontSize: size * (symbol.length > 3 ? 0.28 : 0.36),
      }}
      role="img"
      aria-label={`${meta?.name ?? symbol} logo`}
    >
      {symbol}
    </div>
  );
}
