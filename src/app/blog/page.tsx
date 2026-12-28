import type { Metadata } from "next";
import Link from "next/link";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { SITE_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Blog",
  description: `Real estate insights, market updates, and home tips from ${SITE_NAME}. Stay informed on the Utah County and Salt Lake Valley housing market.`,
  openGraph: {
    title: `Blog | ${SITE_NAME}`,
    description: `Real estate insights, market updates, and home tips from ${SITE_NAME}. Stay informed on the Utah County and Salt Lake Valley housing market.`,
    url: "/blog",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `Blog | ${SITE_NAME}`,
    description: `Real estate insights, market updates, and home tips from ${SITE_NAME}. Stay informed on the Utah County and Salt Lake Valley housing market.`,
  },
};

const POSTS = [
  {
    slug: "utah-december-2026-market-update",
    title: "Utah December 2026 Market Update: Homes Take Longer to Sell and Utah County Buyers Gain Room to Negotiate",
    excerpt:
      "Utah County closed 436 homes in December at an average of $700,872, about 96% of list price. Salt Lake County closed 615 at $631,677, about 98% of list. Days on market rose to 85 and 80. Here's what it means for sellers and buyers heading into 2027.",
    date: "December 28, 2026",
    readTime: "7 min read",
    category: "Market Update",
  },
  {
    slug: "utah-november-2026-market-update",
    title: "Utah November 2026 Market Update: Utah County Sells Near Asking While Salt Lake Buyers Negotiate",
    excerpt:
      "Utah County closed 500 homes in November at an average of $634,905, about 99% of list price. Salt Lake County closed 698 at $639,420, about 97% of list. Days on market held at 78 and 68. Here's what it means for sellers and buyers heading into winter.",
    date: "November 27, 2026",
    readTime: "6 min read",
    category: "Market Update",
  },
  {
    slug: "should-you-list-in-december-or-wait-for-spring",
    title: "Should You List in December, or Wait for Spring? A Plain Answer for Utah Sellers",
    excerpt:
      "December listings face fewer competing homes and more serious buyers. Spring brings more buyers and better curb appeal. Here's how to decide which one fits your home and your timeline.",
    date: "November 27, 2026",
    readTime: "5 min read",
    category: "Seller Strategy",
  },
  {
    slug: "utah-october-2026-market-update",
    title: "Utah October 2026 Market Update: Sales Thin Out and Utah County Prices Reset Lower",
    excerpt:
      "Utah County closed just 66 homes and Salt Lake County 137 in mid-to-late October as higher mortgage rates and the fall season thinned out the market. Days on market rose in both counties, Utah County's average sold price fell below Salt Lake County's, and sellers are still closing within about 2% of list.",
    date: "October 28, 2026",
    readTime: "7 min read",
    category: "Market Update",
  },
  {
    slug: "mortgage-rates-rise-october-2026-what-it-means",
    title: "Mortgage Rates Just Jumped to 7.28% — Here's What It Means for Utah Buyers and Sellers",
    excerpt:
      "The 30-year fixed rate jumped from 7.03% to 7.28% in a single week, its highest level since November 2023. Here's what that does to monthly payments and buying power in Utah County and Salt Lake County, and how buyers and sellers can respond.",
    date: "October 5, 2026",
    readTime: "6 min read",
    category: "Rates & Financing",
  },
  {
    slug: "utah-september-2026-market-update",
    title: "Utah September 2026 Market Update: The Fall Slowdown Arrives as County Prices Split Again",
    excerpt:
      "Utah County closed 214 homes and Salt Lake County closed 296 in the back half of August — both down again as the market eases into fall. Days on market pushed past 70 in Utah County, prices climbed there and slipped in Salt Lake County, and sellers are still closing within about 1.6% of list.",
    date: "September 3, 2026",
    readTime: "7 min read",
    category: "Market Update",
  },
  {
    slug: "end-of-summer-listing-smart-seller-vs-6-percent-agent",
    title: "Listing at the End of Summer in Utah — and How the Smart Seller Program Beats a Traditional 6% Agent",
    excerpt:
      "Late August doesn't mean the selling season is over — Utah buyers are still active and closing near asking price. Here's what listing now actually looks like, and how the Smart Seller Program can save you over $11,000 compared to a traditional 6% agent.",
    date: "August 21, 2026",
    readTime: "8 min read",
    category: "Seller Strategy",
  },
  {
    slug: "utah-august-2026-market-update",
    title: "Utah August 2026 Market Update: Sales Volume Cools as County Prices Diverge",
    excerpt:
      "Utah County closed 195 homes and Salt Lake County closed 278 in the final days of July and first days of August — both down sharply from July's highs. Here's what the pullback in volume and a widening price gap between counties means for buyers and sellers.",
    date: "August 10, 2026",
    readTime: "7 min read",
    category: "Market Update",
  },
  {
    slug: "utah-july-2026-market-update",
    title: "Utah July 2026 Market Update: Sales Volume Hits a 2026 High",
    excerpt:
      "Salt Lake County closed 365 homes and Utah County closed 265 in the first three weeks of July — both 2026 highs. Here's what the surge in sales volume means for buyers and sellers.",
    date: "July 21, 2026",
    readTime: "7 min read",
    category: "Market Update",
  },
  {
    slug: "utah-2026-midyear-market-review",
    title: "Halfway Through 2026: What Utah's Housing Market Has Actually Done (and What's Next)",
    excerpt:
      "A slow winter, a June peak, and an early-July pullback. Here's what six months of Utah County and Salt Lake County closing data actually says — and where the market is headed next.",
    date: "July 8, 2026",
    readTime: "8 min read",
    category: "Year in Review",
  },
  {
    slug: "utah-june-2026-market-update",
    title: "Utah June 2026 Market Update: What the Numbers Mean for Buyers and Sellers",
    excerpt:
      "Salt Lake County homes are selling in 49 days at $688K. Utah County sits at 60 days and $653K. Here's what the mid-June data means — and what to do about it.",
    date: "June 24, 2026",
    readTime: "7 min read",
    category: "Market Update",
  },
  {
    slug: "selling-in-summer-vs-waiting-until-fall-utah-2026",
    title: "Selling in Summer vs. Waiting Until Fall: What Utah's June Data Says",
    excerpt:
      "Utah County closed 185 homes in the first nine days of June. Salt Lake County closed 284. Summer is already here — and the data makes a strong case for sellers who are ready to move.",
    date: "June 9, 2026",
    readTime: "7 min read",
    category: "Seller Strategy",
  },
  {
    slug: "utah-may-2026-market-update-sales-volume-surges",
    title: "Utah's May 2026 Market Update: Sales Volume Is Surging — Here's What That Means for You",
    excerpt:
      "Utah County sales jumped from 95 to 152. Salt Lake County went from 130 to 206. With prices climbing and volume surging, the summer market is here — and it's moving fast.",
    date: "May 21, 2026",
    readTime: "6 min read",
    category: "Market Update",
  },
  {
    slug: "timing-the-market-vs-time-in-the-market",
    title: "Timing the Market vs. Time in the Market — Why Waiting Is Costing You More Than You Think",
    excerpt:
      "Buyers and sellers who keep waiting for the 'perfect moment' are quietly losing money every month. Here's the data on why time in the market almost always beats trying to time it.",
    date: "May 11, 2026",
    readTime: "7 min read",
    category: "Buyers & Sellers",
  },
  {
    slug: "how-interest-rates-affect-your-buying-power",
    title: "How Interest Rates Affect Your Buying Power — and How Smart Buyers Win Anyway",
    excerpt:
      "Interest rates change what you can afford, how you compete, and when you should move. Here's what every Utah buyer needs to understand before entering the market.",
    date: "April 28, 2026",
    readTime: "8 min read",
    category: "Buyers",
  },
  {
    slug: "how-to-sell-your-home-for-top-dollar-in-utah",
    title: "How to Sell Your Home for Top Dollar in Utah's 2026 Market",
    excerpt:
      "Pricing, presentation, and negotiation — here's the proven playbook for getting the most money out of your Utah home sale in 2026.",
    date: "April 20, 2026",
    readTime: "7 min read",
    category: "Sellers",
  },
  {
    slug: "the-two-speed-market-why-pricing-your-home-right-has-never-mattered-more",
    title: "The Two-Speed Market: Why Pricing Your Home Right Has Never Mattered More",
    excerpt:
      "Well-priced homes are selling in 63 days. Overpriced homes are sitting for 121. That 58-day gap is costing sellers thousands — here's how to make sure you're on the right side of it.",
    date: "April 13, 2026",
    readTime: "6 min read",
    category: "Sellers",
  },
  {
    slug: "spring-market-2026-tips-to-get-your-home-ready-to-list",
    title: "The Spring Market Is Here: Tips & Tricks to Get Your Home Ready to List",
    excerpt:
      "Spring is the most competitive selling season in Utah. Here's what you need to do right now to maximize your home's value and attract serious buyers.",
    date: "April 6, 2026",
    readTime: "7 min read",
    category: "Sellers",
  },
];

export default function BlogPage() {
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
        <div className="relative mx-auto max-w-7xl px-6 text-center">
          <p className="text-accent text-sm font-medium tracking-[0.2em] uppercase mb-4">
            Childs Real Estate
          </p>
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-white mb-6">
            Blog & Market Updates
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Real estate insights, market trends, and practical advice for buyers
            and sellers across Utah County and the Salt Lake Valley.
          </p>
        </div>
      </section>

      {/* Posts */}
      <section className="py-20 md:py-28 bg-background">
        <div className="max-w-4xl mx-auto px-6">
          <div className="space-y-10">
            {POSTS.map((post) => (
              <article
                key={post.slug}
                className="group border border-border/50 rounded-2xl p-8 hover:border-accent/30 hover:shadow-lg transition-all"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xs font-semibold text-accent bg-accent/10 px-3 py-1 rounded-full">
                    {post.category}
                  </span>
                  <span className="flex items-center gap-1 text-muted-foreground text-xs">
                    <Calendar className="h-3 w-3" />
                    {post.date}
                  </span>
                  <span className="flex items-center gap-1 text-muted-foreground text-xs">
                    <Clock className="h-3 w-3" />
                    {post.readTime}
                  </span>
                </div>
                <h2 className="font-heading text-2xl md:text-3xl font-semibold text-foreground mb-3 group-hover:text-accent transition-colors">
                  {post.title}
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {post.excerpt}
                </p>
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-2 text-accent font-medium text-sm hover:gap-3 transition-all"
                >
                  Read Article <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
