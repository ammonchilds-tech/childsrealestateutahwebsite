import Link from "next/link";
import { MARKET_COUNTIES, MARKET_PERIOD, MARKET_POST } from "@/lib/market-stats";

/**
 * Wasatch Front Market Snapshot: no headline date range, figures are date-stamped in the small print.
 * Update the numbers in src/lib/market-stats.ts, and the summary paragraph below to match.
 */
export function MarketStats() {
  return (
    <section className="bg-ink text-white py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div>
            <p className="text-gold text-xs font-bold tracking-[0.18em] uppercase mb-2">
              Utah &amp; Salt Lake Counties
            </p>
            <h2 className="font-display text-4xl md:text-5xl leading-none">
              Wasatch Front Market Snapshot
            </h2>
          </div>
          <p className="text-white/70 text-sm max-w-xl leading-relaxed">
            In December, homes averaged 85 days on market in Utah County and 80 in
            Salt Lake County. They sold for about 96% and 98% of list price. With
            homes taking longer to sell, pricing right from day one matters.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12">
          {MARKET_COUNTIES.map((county, i) => (
            <div key={county.name}>
              <p className="text-white/60 text-xs font-bold tracking-[0.18em] uppercase mb-4">
                {county.name}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
                {county.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className={`border-t-4 pt-3 ${i === 0 ? "border-gold" : "border-white"}`}
                  >
                    <p className="font-display text-4xl md:text-[44px] leading-none">
                      {stat.value}
                    </p>
                    <p className="text-white/70 text-xs font-medium mt-1.5 leading-tight">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-8 text-white/50 text-xs">
          Figures: closed sales, {MARKET_PERIOD}. Source: WFRMLS. Details in our{" "}
          <Link href={MARKET_POST.href} className="underline underline-offset-2 hover:text-gold">
            {MARKET_POST.label}
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
