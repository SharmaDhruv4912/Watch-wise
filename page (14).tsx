import Link from "next/link";
import { ArrowRight, ArrowUpRight, ShieldCheck, Sparkles, LineChart } from "lucide-react";
import { MagneticButton } from "@/components/magnetic-button";
import { Reveal } from "@/components/reveal";
import { WatchCard } from "@/components/watch-card";
import { WatchVisual } from "@/components/watch-visual";
import { NewsletterForm } from "@/components/newsletter-form";
import { articles, watches } from "@/lib/data";

const stats = [
  ["1,200+", "Indian price checks"],
  ["86", "buyer scenarios mapped"],
  ["34", "retailer signals"],
  ["9.4/10", "consultation satisfaction"],
];

const ticker = ["Sapphire crystal", "INR pricing", "Authorised dealers", "Honest reviews", "Wrist-fit advice", "After-sales reality"];

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Watchwise India",
    url: "https://watchwise.in",
    sameAs: ["https://instagram.com/watchwiseindia"],
    areaServed: "IN",
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* HERO */}
      <section className="px-4 pb-16 pt-32 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl text-center">
          <Reveal>
            <h1 className="editorial text-balance text-[17vw] leading-[0.86] text-[#004553] sm:text-[13vw] lg:text-[10.5rem]">
              Buy the <em className="text-[#d9c148] [-webkit-text-stroke:1px_#004553]">right</em> watch,
              <br className="hidden sm:block" /> not the loudest.
            </h1>
          </Reveal>
          <Reveal delay={0.1} className="mx-auto my-8 max-w-3xl">
            <div className="dots" />
            <p className="mt-6 text-xl uppercase leading-7 text-[#004553]">
              Indian watch intelligence — guides, data-led recommendations and concierge consultation
            </p>
            <p className="text-lg uppercase text-[#004553]/65">New Delhi · Mumbai · Bengaluru</p>
          </Reveal>
        </div>

        <div className="mx-auto mt-6 grid max-w-7xl gap-5 lg:grid-cols-2">
          <Reveal>
            <Link href="/finder" className="group relative grid min-h-[520px] overflow-hidden rounded-[20px] bg-[#d9c148] p-6 text-[#004553] transition hover:-translate-y-1 sm:p-8">
              <p className="text-sm uppercase">Step one</p>
              <div className="self-center transition duration-500 group-hover:scale-105"><WatchVisual /></div>
              <div className="flex items-end justify-between gap-4">
                <div>
                  <h2 className="editorial text-6xl leading-none">Watch finder</h2>
                  <p className="mt-3 max-w-xs text-lg uppercase leading-6">Answer five questions. Get a shortlist in rupees.</p>
                </div>
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[#004553] text-[#d9c148] transition group-hover:rotate-45"><ArrowUpRight /></span>
              </div>
            </Link>
          </Reveal>
          <Reveal delay={0.1}>
            <Link href="/consultation" className="group relative grid min-h-[520px] overflow-hidden rounded-[20px] bg-[#004553] p-6 text-[#e3e8e3] transition hover:-translate-y-1 sm:p-8">
              <p className="text-sm uppercase text-[#ff9999]">Step two</p>
              <div className="self-center text-center">
                <p className="editorial text-[9rem] leading-none text-[#ff9999] sm:text-[12rem]">₹</p>
                <p className="-mt-4 text-xl uppercase text-[#e3e8e3]/80">999 · 2,499 · 4,999</p>
              </div>
              <div className="flex items-end justify-between gap-4">
                <div>
                  <h2 className="editorial text-6xl leading-none">Book a consult</h2>
                  <p className="mt-3 max-w-xs text-lg uppercase leading-6 text-[#e3e8e3]/80">One-to-one advice before you spend a rupee.</p>
                </div>
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[#ff9999] text-[#004553] transition group-hover:rotate-45"><ArrowUpRight /></span>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* TICKER */}
      <section className="marquee overflow-hidden bg-[#d9c148] py-4 text-[#004553]" aria-hidden="true">
        <div className="marquee-track">
          {[...ticker, ...ticker, ...ticker, ...ticker].map((item, i) => (
            <span key={i} className="flex items-center whitespace-nowrap text-2xl uppercase">
              <span className="px-8">{item}</span>
              <span className="editorial text-3xl">✦</span>
            </span>
          ))}
        </div>
      </section>

      {/* MANIFESTO */}
      <section className="px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.3fr_.7fr] lg:items-end">
          <Reveal>
            <p className="mb-6 text-sm uppercase">En Watchwise</p>
            <p className="editorial text-[13vw] leading-[0.9] sm:text-8xl lg:text-9xl">
              Honest advice <span className="text-[#ff9999]">meets</span> Indian buying reality.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-xl leading-7 text-[#004553]/80">
              INR pricing, retailer confidence, wrist fit and after-sales — checked for you, with every affiliate link disclosed.
            </p>
            <div className="mt-8"><MagneticButton href="/about" variant="ghost">Our approach</MagneticButton></div>
          </Reveal>
        </div>
      </section>

      {/* STATS */}
      <section className="quiet-band px-4 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(([value, label]) => (
            <Reveal key={label} className="border-[#004553]/18 py-8 sm:border-r sm:px-8 sm:first:pl-0 last:border-r-0">
              <p className="editorial text-7xl leading-none">{value}</p>
              <p className="mt-2 text-base uppercase text-[#004553]/70">{label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* COLLECTIONS */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="text-sm uppercase">Featured collections</p>
            <h2 className="editorial mt-3 text-6xl sm:text-8xl">Curated for Indian wrists</h2>
          </div>
          <Link href="/finder" className="inline-flex items-center gap-2 text-lg uppercase underline-offset-4 hover:underline">
            Explore finder <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {watches.slice(0, 3).map((watch, index) => (
            <Reveal key={watch.id} delay={index * 0.08}>
              <WatchCard watch={watch} index={index} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* GUIDES */}
      <section className="bg-[#004553] px-4 py-24 text-[#e3e8e3] sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.85fr_1.15fr]">
          <Reveal>
            <p className="text-sm uppercase text-[#ff9999]">The journal</p>
            <h2 className="editorial mt-3 text-6xl leading-[0.95] sm:text-8xl">Guides that read like a magazine.</h2>
            <p className="mt-6 max-w-md text-xl leading-7 text-[#e3e8e3]/75">
              Buying guides, comparisons and retailer notes built around how India actually searches and shops.
            </p>
            <div className="mt-8"><MagneticButton href="/guides">All guides</MagneticButton></div>
          </Reveal>
          <div className="grid gap-4">
            {articles.map((article, index) => (
              <Reveal key={article.slug} delay={index * 0.06}>
                <Link
                  href={`/guides/${article.slug}`}
                  className="group grid gap-4 rounded-[20px] bg-[#e3e8e3] p-6 text-[#004553] transition hover:bg-[#d9c148] sm:grid-cols-[1fr_auto]"
                >
                  <div>
                    <p className="text-sm uppercase text-[#004553]/65">{article.category} / {article.readTime}</p>
                    <h3 className="editorial mt-2 text-4xl leading-none">{article.title}</h3>
                    <p className="mt-3 text-lg leading-6 text-[#004553]/75">{article.excerpt}</p>
                  </div>
                  <ArrowUpRight className="h-6 w-6 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="mx-auto grid max-w-7xl gap-5 px-4 py-24 sm:px-6 lg:grid-cols-3 lg:px-8">
        {[
          [ShieldCheck, "Buyer confidence", "Authenticity guides, AD vs grey-market education, invoice checks and service-cost context.", "bg-[#9eb7a6]"],
          [Sparkles, "Concierge advice", "Style forms, wrist-photo uploads and scheduled calls, with Razorpay-ready checkout.", "bg-[#d9c148]"],
          [LineChart, "Built to grow", "Wishlists, ownership profiles and affiliate attribution modelled from day one.", "bg-[#ff9999]"],
        ].map(([Icon, title, body, bg]) => (
          <Reveal key={title as string} className={`${bg as string} min-h-[340px] rounded-[20px] p-7 text-[#004553]`}>
            <Icon className="h-7 w-7" />
            <h3 className="editorial mt-16 text-5xl leading-none">{title as string}</h3>
            <p className="mt-4 text-xl leading-6">{body as string}</p>
          </Reveal>
        ))}
      </section>

      {/* NEWSLETTER */}
      <section className="px-4 pb-24 sm:px-6 lg:px-8">
        <Reveal className="mx-auto grid max-w-7xl gap-8 rounded-[20px] bg-[#ff9999] p-7 text-[#004553] sm:p-12 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="text-sm uppercase">The Watchwise letter</p>
            <h2 className="editorial mt-3 text-6xl leading-[0.95] sm:text-8xl">Join the Indian watch letter.</h2>
            <p className="mt-5 max-w-2xl text-xl leading-7">
              Weekly buying signals, price notes and honest recommendations — before festival-season chaos begins.
            </p>
          </div>
          <NewsletterForm />
        </Reveal>
      </section>
    </main>
  );
}
