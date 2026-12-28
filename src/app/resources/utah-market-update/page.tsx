import type { Metadata } from "next";
import Link from "next/link";
import { TrendingUp, Home, Clock, BarChart3, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE_NAME } from "@/lib/constants";
import { MARKET_COUNTIES, MARKET_PERIOD, MARKET_POST, PREVIOUS_PERIOD } from "@/lib/market-stats";

export const metadata: Metadata = {
  title: `Utah Market Update | ${SITE_NAME}`,
  description:
    "Current Utah County and Salt Lake Valley real estate market stats — average prices, days on market, number of sales, and what it means for buyers and sellers.",
  openGraph: {
    title: `Utah Market Update | ${SITE_NAME}`,
    description: "Current Utah County and Salt Lake Valley real estate market stats — average prices, days on market, number of sales, and what it means for buyers and sellers.",
    url: "/resources/utah-market-update",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: `Utah Market Update | ${SITE_NAME}`,
    description: "Current Utah County and Salt Lake Valley real estate market stats — average prices, days on market, number of sales, and what it means for buyers and sellers.",
  },
};

const COUNTY_CITIES: Record<string, string> = {
  "Utah County": "Highland · Alpine · Lehi · American Fork · Provo · Orem · Cedar Hills",
  "Salt Lake County": "Draper · Sandy · South Jordan · Murray · West Jordan · Millcreek",
};

// Written for the figures in src/lib/market-stats.ts; revise when those change.
const INSIGHTS = [
  {
    title: "Homes Are Taking Longer to Sell",
    body:
      "Average days on market rose from 78 to 85 in Utah County and from 68 to 80 in Salt Lake County. If you're selling, plan for a longer timeline than you would have last summer.",
    icon: Clock,
  },
  {
    title: "Buyers Have Room to Negotiate",
    body:
      "Homes sold for about 96% of list price in Utah County, down from about 99% in November. Salt Lake County held steady at about 98%.",
    icon: BarChart3,
  },
  {
    title: "Fewer Homes Are Closing",
    body:
      "Sales were down about 12 to 13% from November in both counties. These figures were pulled before the end of December, so final counts may come in higher.",
    icon: Home,
  },
  {
    title: "Read Average Prices With Care",
    body:
      "Utah County's average sold price rose about 10% in a month, but the mix of homes sold can move an average that much. Recent sales near you are a better guide to what your home is worth.",
    icon: TrendingUp,
  },
];

export default function UtahMarketUpdatePage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <section
        className="relative py-24 md:py-32 overflow-hidden"
        style={{
          background:
            "#0A0A0A",
        }}
      >
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 25% 25%, white 1px, transparent 1px), radial-gradient(circle at 75% 75%, white 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-12 bg-accent/60" />
            <span className="text-accent text-sm font-medium tracking-[0.2em] uppercase">
              Market
            </span>
            <div className="h-px w-12 bg-accent/60" />
          </div>
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/10 mb-6">
            <TrendingUp className="h-8 w-8 text-accent" />
          </div>
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl text-white leading-[1.1] mb-4">
            Utah Market Update
          </h1>
          <p className="text-accent text-sm font-medium tracking-wider uppercase mb-4">
            {MARKET_PERIOD}
          </p>
          <p className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Current conditions across Utah County and the Salt Lake Valley —
            what buyers and sellers need to know right now.
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-6 py-16 space-y-20">

        {MARKET_COUNTIES.map((county) => (
          <section key={county.name}>
            <div className="mb-8">
              <h2 className="font-heading text-2xl md:text-3xl text-foreground font-semibold">
                {county.name}
              </h2>
              <p className="text-muted-foreground mt-1">{COUNTY_CITIES[county.name]}</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {county.stats.map((stat) => (
                <div key={stat.label} className="bg-white border border-border rounded-xl p-5 shadow-sm">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">{stat.label}</p>
                  <p className="font-heading text-2xl text-foreground font-semibold">{stat.value}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {stat.previous} in {PREVIOUS_PERIOD.split(" ")[0]}
                  </p>
                </div>
              ))}
            </div>
          </section>
        ))}

        {/* Market Insights */}
        <section>
          <h2 className="font-heading text-2xl md:text-3xl text-foreground font-semibold mb-8">
            Market Insights
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {INSIGHTS.map((insight) => (
              <div key={insight.title} className="bg-white border border-border rounded-xl p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                    <insight.icon className="h-5 w-5 text-accent" />
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-foreground">{insight.title}</h3>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">{insight.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Disclaimer */}
        <p className="text-xs text-muted-foreground border-t border-border pt-6">
          Closed sales, {MARKET_PERIOD}. Source: WFRMLS. Read the full{" "}
          <Link href={MARKET_POST.href} className="underline underline-offset-2">{MARKET_POST.label}</Link>.
          Statistics are for informational purposes and may vary. Contact Childs Real Estate for a personalized market
          analysis of your specific neighborhood or property.
        </p>
      </div>

      {/* CTA */}
      <section
        className="relative py-20 overflow-hidden"
        style={{ background: "#0A0A0A" }}
      >
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-heading text-3xl md:text-4xl text-white mb-4">
            Want a <span className="text-accent">Free Market Analysis</span>?
          </h2>
          <p className="text-white/70 text-lg mb-8 max-w-xl mx-auto">
            Get a detailed breakdown of what your home is worth — or what you
            can expect to pay — in today&apos;s Utah market.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild variant="accent" size="lg">
              <Link href="/contact">Request a Free Analysis</Link>
            </Button>
            <Button asChild size="lg" className="bg-white/10 text-white border border-white/20 hover:bg-white/20">
              <Link href="/resources">
                More Resources
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
