import Link from "next/link";

const groups: Array<[string, Array<[string, string]>]> = [
  ["Platform", [["Finder", "/finder"], ["Consultation", "/consultation"], ["Guides", "/guides"], ["Compare", "/compare"], ["Encyclopedia", "/encyclopedia"]]],
  ["Trust", [["About", "/about"], ["Contact", "/contact"], ["Refund policy", "/refund"], ["Privacy", "/privacy"], ["Terms", "/terms"]]],
  ["Business", [["Affiliate disclosure", "/affiliate-disclosure"], ["Sponsored reviews", "/contact"], ["Marketplace", "/community"], ["Media kit", "/contact"], ["Admin", "/admin"]]],
];

export function Footer() {
  return (
    <footer className="bg-[#004553] px-4 pb-10 pt-20 text-[#e3e8e3] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="editorial text-[18vw] leading-[0.8] text-[#d9c148] lg:text-[13rem]">Watchwise</p>
        <div className="dots my-10 text-[#e3e8e3]" style={{ backgroundImage: "radial-gradient(circle, #e3e8e3 1.6px, transparent 1.8px)" }} />
        <div className="grid gap-10 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <p className="max-w-md text-lg leading-7 text-[#e3e8e3]/80">
              Indian watch intelligence for practical buyers, collectors and the next generation of enthusiasts. Editorial first, commerce second, trust always.
            </p>
            <p className="mt-8 text-sm uppercase text-[#d9c148]">Built for India. Ready for resale.</p>
          </div>
          <div className="grid gap-8 sm:grid-cols-3">
            {groups.map(([title, items]) => (
              <div key={title}>
                <p className="text-sm uppercase text-[#ff9999]">{title}</p>
                <div className="mt-4 grid gap-3 text-lg text-[#e3e8e3]/85">
                  {items.map(([item, href]) => (
                    <Link key={item} href={href} className="transition hover:text-[#d9c148]">
                      {item}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <p className="mt-14 text-sm uppercase text-[#e3e8e3]/50">© {new Date().getFullYear()} Watchwise India</p>
      </div>
    </footer>
  );
}
