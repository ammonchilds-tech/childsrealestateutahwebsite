import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, Clock, ArrowLeft, ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Utah December 2026 Market Update: Homes Take Longer to Sell and Utah County Buyers Gain Room to Negotiate",
  description:
    "Utah County closed 436 homes in December at an average of $700,872, about 96% of list price. Salt Lake County closed 615 at $631,677, about 98% of list. Days on market rose to 85 and 80. Here's what it means for sellers and buyers heading into 2027.",
  alternates: { canonical: "/blog/utah-december-2026-market-update" },
  openGraph: {
    title: "Utah December 2026 Market Update: Homes Take Longer to Sell and Utah County Buyers Gain Room to Negotiate",
    description:
      "Utah County closed 436 homes in December at an average of $700,872, about 96% of list price. Salt Lake County closed 615 at $631,677, about 98% of list. Days on market rose to 85 and 80. Here's what it means for sellers and buyers heading into 2027.",
    url: "/blog/utah-december-2026-market-update",
    type: "article",
    publishedTime: "2026-12-28",
  },
  twitter: {
    card: "summary_large_image",
    title: "Utah December 2026 Market Update: Homes Take Longer to Sell and Utah County Buyers Gain Room to Negotiate",
    description:
      "Utah County closed 436 homes in December at an average of $700,872, about 96% of list price. Salt Lake County closed 615 at $631,677, about 98% of list. Days on market rose to 85 and 80. Here's what it means for sellers and buyers heading into 2027.",
  },
};

const SECTIONS = [
  {
    number: "01",
    title: "The Numbers: December at a Glance",
    body: "Utah County closed 436 homes in December at an average sold price of $700,872 against an average list price of $730,456, a sold-to-list ratio of about 96.0%. Salt Lake County closed 615 homes at $631,677 sold versus $647,731 listed, about 97.5%. Average days on market came in at 85 in Utah County and 80 in Salt Lake County. We pulled these numbers before the month ended, so the final December sales counts may come in higher.",
    tip: "Averages describe a whole county. For your own home, recent sales of similar homes nearby are a much better guide.",
  },
  {
    number: "02",
    title: "Utah County: A Higher Average Price, and a Bigger Gap",
    body: "Utah County's average sold price rose from $634,905 in November to $700,872 in December, about 10%. That doesn't mean your home gained 10% in a month. The average list price rose too, from $639,773 to $730,456, so more expensive homes may simply have made up a larger share of December's sales. The number to watch is the gap between list and sold price. In November it was under $5,000. In December it was nearly $30,000.",
    tip: "Don't raise your asking price because the county average went up. Price from what similar homes near you have actually sold for.",
  },
  {
    number: "03",
    title: "Salt Lake County: Steady Prices, Slower Sales",
    body: "Salt Lake County's average sold price slipped about 1%, from $639,420 to $631,677. Homes sold for about 97.5% of list price, nearly the same as November's 97.4%, for an average gap of about $16,000. The bigger change was time: average days on market went from 68 to 80. Buyers aren't pushing prices down much more than they were last month, but they are taking longer to commit.",
    tip: "If you're selling in Salt Lake County, plan your move around a longer timeline, and ask your agent what similar homes near you have taken to sell.",
  },
  {
    number: "04",
    title: "Fewer Sales, More Days on Market",
    body: "Sales were down from November in both counties: 500 to 436 in Utah County and 698 to 615 in Salt Lake County, about 12 to 13% each, with a few days of December still to count. Mortgage rates are part of the backdrop. Freddie Mac's average 30-year fixed rate was 7.21% on December 24, up from 7.15% the week before and 6.18% a year earlier. Higher rates mean higher monthly payments, and that makes buyers more careful about price.",
    tip: "If your home has been listed for a while, look at the price, the photos and the showing feedback together before the spring listings arrive.",
  },
  {
    number: "05",
    title: "Selling in Early 2027: Full Service from 1%",
    body: "If you're thinking about listing this winter or in the spring, the Smart Seller Program gives you full-service marketing and negotiation for less than a traditional commission. Gold (1%) covers HDR photography, a professional market analysis, MLS and 500+ website syndication, 24/7 showing service, and contract negotiation. Diamond (1.99%) adds drone photography, a dedicated showing agent, a featured open house, and weekly social media ads. Platinum (2.49%) adds a Zillow Showcase listing, an interactive 3D tour, virtual staging, paid social media ads, and multiple open houses. Every package can be canceled anytime.",
    tip: "On a $700,000 home, about Utah County's December average, the difference between a 1% and a 3% listing fee is $14,000.",
  },
  {
    number: "06",
    title: "What This Means If You're Buying",
    body: "Last month we said Salt Lake County buyers had the most room to negotiate. In December that flipped. Utah County homes sold for about 4% below list on average, compared with about 2.5% in Salt Lake County. Those are averages, and a well-priced new listing can still sell close to asking. With rates above 7%, it's also worth asking for a seller-paid rate buydown or help with closing costs, since either one can matter as much as a price cut.",
    tip: "Ask how long a home has been listed and whether the price has already dropped. Both tell you how flexible the seller may be.",
  },
];

export default function DecemberMarketUpdatePost() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "#0A0A0A",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "radial-gradient(circle, #D8AA3F 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-accent text-sm font-medium mb-6 hover:gap-3 transition-all"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Blog
          </Link>
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="text-xs font-semibold text-accent bg-accent/20 px-3 py-1 rounded-full">
              Market Update
            </span>
            <span className="flex items-center gap-1 text-white/60 text-xs">
              <Calendar className="h-3 w-3" /> <time dateTime="2026-12-28">December 28, 2026</time>
            </span>
            <span className="flex items-center gap-1 text-white/60 text-xs">
              <Clock className="h-3 w-3" /> 7 min read
            </span>
          </div>
          <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl text-white leading-tight mb-6">
            Utah December 2026 Market Update: Homes Take Longer to Sell and Utah County Buyers Gain Room to Negotiate
          </h1>
          <p className="text-white/70 text-lg leading-relaxed">
            Utah County closed 436 homes in December at about 96% of list
            price. Salt Lake County closed 615 at about 98% of list. Days on
            market rose to 85 and 80.
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16 bg-background">
        <div className="max-w-3xl mx-auto px-6">
          <div className="prose prose-lg max-w-none text-muted-foreground">
            <p className="text-lg leading-relaxed">
              Homes took longer to sell in December in both counties, and fewer
              of them closed. The biggest change was in Utah County, where homes
              went from selling very close to asking price in November to about
              4% below it.
            </p>
            <p className="text-lg leading-relaxed mt-4">
              Here&apos;s what the numbers say, and what they mean if you&apos;re
              planning to buy or sell in early 2027.
            </p>
          </div>
        </div>
      </section>

      {/* Stats callout */}
      <section className="py-10 bg-primary/5 border-y border-border">
        <div className="max-w-3xl mx-auto px-6">
          <div className="grid grid-cols-2 gap-6">
            <div className="rounded-2xl bg-primary p-6">
              <p className="text-accent text-xs font-semibold tracking-widest uppercase mb-4">
                Utah County
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Avg Days on Market", value: "85" },
                  { label: "Number of Sales", value: "436" },
                  { label: "Avg List Price", value: "$730K" },
                  { label: "Avg Sold Price", value: "$701K" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="font-heading text-2xl text-accent font-semibold">
                      {stat.value}
                    </p>
                    <p className="text-white/70 text-xs mt-0.5 leading-tight">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl bg-primary p-6">
              <p className="text-accent text-xs font-semibold tracking-widest uppercase mb-4">
                Salt Lake County
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Avg Days on Market", value: "80" },
                  { label: "Number of Sales", value: "615" },
                  { label: "Avg List Price", value: "$648K" },
                  { label: "Avg Sold Price", value: "$632K" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="font-heading text-2xl text-accent font-semibold">
                      {stat.value}
                    </p>
                    <p className="text-white/70 text-xs mt-0.5 leading-tight">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <p className="text-center text-muted-foreground text-xs mt-4">
            December 2026 · Source: WFRMLS
          </p>
        </div>
      </section>

      {/* Sections */}
      <section className="pb-20 pt-16 bg-background">
        <div className="max-w-3xl mx-auto px-6">
          <div className="space-y-12">
            {SECTIONS.map((section) => (
              <div key={section.number} className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                    <span className="font-heading text-accent font-bold text-sm">
                      {section.number}
                    </span>
                  </div>
                </div>
                <div className="flex-1">
                  <h2 className="font-heading text-xl font-semibold text-foreground mb-3">
                    {section.title}
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    {section.body}
                  </p>
                  <div className="bg-accent/5 border-l-2 border-accent rounded-r-lg px-4 py-3">
                    <p className="text-sm text-foreground/80 leading-relaxed">
                      <span className="font-semibold text-accent">Pro tip: </span>
                      {section.tip}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-12 text-muted-foreground leading-relaxed">
            Deciding on timing? Read{" "}
            <Link href="/blog/should-you-list-in-december-or-wait-for-spring" className="text-accent font-semibold underline underline-offset-4">
              Should you list in winter, or wait for spring?
            </Link>{" "}
            — or see what&apos;s happening in{" "}
            <Link href="/areas/american-fork" className="text-accent font-semibold underline underline-offset-4">American Fork</Link>,{" "}
            <Link href="/areas/lehi" className="text-accent font-semibold underline underline-offset-4">Lehi</Link>, and{" "}
            <Link href="/areas/highland" className="text-accent font-semibold underline underline-offset-4">Highland</Link>.
          </p>

          {/* Smart Seller Package Comparison */}
          <div className="mt-16 rounded-2xl border border-border/60 overflow-hidden">
            <div className="bg-primary px-8 py-6">
              <p className="text-accent text-xs font-semibold tracking-widest uppercase mb-1">
                Childs Real Estate
              </p>
              <h3 className="font-heading text-2xl text-white">
                Smart Seller Programs at a Glance
              </h3>
              <p className="text-white/60 text-sm mt-1">
                Full MLS exposure, professional photography, expert negotiation — cancel anytime.
              </p>
            </div>
            <div className="divide-y divide-border/50">
              {[
                {
                  name: "Gold",
                  fee: "1%",
                  features: [
                    "HDR interior & exterior photos",
                    "Professional market analysis",
                    "Listed on MLS and 500+ websites",
                    "24/7 showing service",
                    "Professional contract negotiation",
                  ],
                },
                {
                  name: "Diamond",
                  fee: "1.99%",
                  features: [
                    "Everything in Gold, plus:",
                    "Professional drone photos",
                    "Dedicated showing agent",
                    "Featured open house",
                    "Weekly social media ads",
                  ],
                  popular: true,
                },
                {
                  name: "Platinum",
                  fee: "2.49%",
                  features: [
                    "Everything in Gold & Diamond, plus:",
                    "Zillow Showcase listing ★",
                    "Interactive 3D home tour",
                    "Virtual staging",
                    "Paid social media ads & multiple open houses",
                  ],
                },
              ].map((pkg) => (
                <div key={pkg.name} className="px-8 py-6 flex items-start gap-6 bg-background">
                  <div className="flex-shrink-0 w-28">
                    <p className="font-heading text-lg text-foreground">{pkg.name}</p>
                    <p className="font-heading text-3xl text-accent font-semibold">{pkg.fee}</p>
                    <p className="text-muted-foreground text-xs">listing fee</p>
                    {pkg.popular && (
                      <span className="inline-block mt-1 text-xs font-semibold text-accent bg-accent/10 px-2 py-0.5 rounded-full">
                        Most Popular
                      </span>
                    )}
                  </div>
                  <ul className="space-y-2 flex-1">
                    {pkg.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <Check className="h-4 w-4 text-accent flex-shrink-0 mt-0.5" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="bg-muted/40 px-8 py-4 text-center">
              <Button asChild variant="accent" size="sm" className="gap-2">
                <Link href="/packages">
                  See Full Package Details <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <p className="text-xs text-muted-foreground mt-3">
                $295 transaction fee due at closing. Buyer&apos;s agent commission negotiated separately. Seller can cancel anytime.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sources */}
      <section className="py-10 bg-background border-t border-border">
        <div className="max-w-3xl mx-auto px-6">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3">
            Sources
          </p>
          <ul className="space-y-1 text-xs text-muted-foreground">
            <li>
              Wasatch Front Regional Multiple Listing Service (WFRMLS) — Utah County &amp; Salt Lake County market data, December 2026.
            </li>
            <li>
              November comparisons: our{" "}
              <Link href="/blog/utah-november-2026-market-update" className="underline">November 2026 market update</Link>{" "}
              (WFRMLS).
            </li>
            <li>
              <a href="https://www.freddiemac.com/pmms" target="_blank" rel="noopener noreferrer" className="underline">Freddie Mac Primary Mortgage Market Survey</a>
              , December 24, 2026.
            </li>
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p className="text-accent text-sm font-medium tracking-[0.2em] uppercase mb-4">
            The Market Is Moving
          </p>
          <h2 className="font-heading text-3xl md:text-4xl text-white mb-6">
            Let&apos;s Talk About Your Next Move
          </h2>
          <p className="text-white/70 text-lg mb-8 max-w-xl mx-auto">
            Whether you&apos;re ready to list or just starting to think about it,
            we&apos;ll give you a straight read on what your home is worth and what
            the market looks like for your specific situation — no pressure,
            just data.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="accent" className="gap-2">
              <Link href="/#home-value">
                Get My Home Value <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              className="border border-white/30 bg-white/10 text-white hover:bg-white/20"
            >
              <Link href="/packages">View Smart Seller Programs</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Back to blog */}
      <section className="py-10 bg-background border-t border-border">
        <div className="max-w-3xl mx-auto px-6">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-accent font-medium text-sm hover:gap-3 transition-all"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Blog
          </Link>
        </div>
      </section>
    </>
  );
}
