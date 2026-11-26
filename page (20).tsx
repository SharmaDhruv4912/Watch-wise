import type { Metadata } from "next";
import Link from "next/link";
import { Search } from "lucide-react";
import { articles } from "@/lib/data";

export const metadata: Metadata = {
  title: "Watch Guide Blog",
  description:
    "SEO optimized Indian watch buying guides, brand histories, maintenance education and luxury watch explainers.",
};

const categories = [
  "Buying Guides",
  "Brand History",
  "Watch Education",
  "Affordable Watches",
  "Luxury Watches",
  "Automatic Watch Guides",
  "Maintenance",
  "Strap Guides",
];

export default function GuidesPage() {
  return (
    <main className="px-4 py-28 sm:px-6 lg:px-8">
      <section className="mx-auto max-w-7xl">
        <p className="text-xs uppercase text-[#004553]">Editorial library</p>
        <div className="mt-4 grid gap-8 lg:grid-cols-[1fr_420px]">
          <h1 className="editorial text-6xl leading-none text-[#004553]">
            Buying guides with taste, specs and Indian retail context.
          </h1>
          <div className="noise-panel h-fit rounded-[20px] p-4">
            <label className="flex h-12 items-center gap-3 rounded-2xl border border-[#004553]/18 bg-[#f3f6f3] px-4 text-[#004553]/70">
              <Search className="h-4 w-4" />
              <input placeholder="Search guides, brands, terms" className="min-w-0 flex-1 bg-transparent text-[#004553] outline-none" />
            </label>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap gap-2">
          {categories.map((category) => (
            <span key={category} className="rounded-full border border-[#004553]/18 px-4 py-2 text-sm text-[#004553]/70">
              {category}
            </span>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-16 grid max-w-7xl gap-5 lg:grid-cols-3">
        {articles.map((article) => (
          <Link key={article.slug} href={`/guides/${article.slug}`} className="noise-panel group rounded-[20px] p-6 transition hover:border-[#004553]">
            <p className="text-xs uppercase text-[#004553]/70">{article.category} / {article.readTime}</p>
            <h2 className="editorial mt-8 text-4xl text-[#004553]">{article.title}</h2>
            <p className="mt-5 text-sm leading-6 text-[#004553]/70">{article.excerpt}</p>
          </Link>
        ))}
      </section>
    </main>
  );
}
