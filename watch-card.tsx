import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { formatINR, type Watch } from "@/lib/data";
import { WatchVisual } from "@/components/watch-visual";

const blocks = ["bg-[#d9c148]", "bg-[#ff9999]", "bg-[#9eb7a6]"] as const;

export function WatchCard({ watch, index = 0 }: { watch: Watch; index?: number }) {
  return (
    <article className="group grid min-h-[480px] overflow-hidden rounded-[20px] bg-[#f3f6f3] ring-1 ring-[#004553]/12 transition duration-500 hover:-translate-y-1">
      <div className={`relative px-6 pb-2 pt-5 ${blocks[index % 3]}`}>
        <div className="flex items-start justify-between text-sm uppercase text-[#004553]">
          <span className="font-semibold">{watch.brand}</span>
          <span>{watch.movement}</span>
        </div>
        <div className="my-4 transition duration-500 group-hover:scale-[1.03]">
          <WatchVisual tone={index % 3 === 0 ? "champagne" : index % 3 === 1 ? "silver" : "jade"} />
        </div>
      </div>
      <div className="p-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h3 className="editorial text-4xl leading-none text-[#004553]">{watch.name}</h3>
            <p className="mt-2 text-lg uppercase text-[#004553]/70">{formatINR(watch.price)}</p>
          </div>
          <Link
            href={watch.affiliateUrl}
            className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#004553] text-[#e3e8e3] transition hover:bg-[#d9c148] hover:text-[#004553]"
            aria-label={`Buy ${watch.name}`}
          >
            <ArrowUpRight className="h-5 w-5" />
          </Link>
        </div>
        <p className="mt-4 text-lg leading-6 text-[#004553]/75">{watch.summary}</p>
      </div>
    </article>
  );
}
