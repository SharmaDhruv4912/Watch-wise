import type { Metadata } from "next";
import { watches, formatINR } from "@/lib/data";

export const metadata: Metadata = {
  title: "Watch Comparison",
  description:
    "Compare watches by movement, crystal, water resistance, price, value score and design rating.",
};

const rows = ["price", "movement", "crystal", "waterResistance", "caseSize", "valueScore", "designScore"] as const;

export default function ComparePage() {
  const selected = watches.slice(0, 3);

  return (
    <main className="px-4 py-28 sm:px-6 lg:px-8">
      <section className="mx-auto max-w-7xl">
        <p className="text-xs uppercase text-[#004553]">Spec intelligence</p>
        <h1 className="editorial mt-4 max-w-4xl text-6xl leading-none text-[#004553]">
          Compare value, design and ownership tradeoffs.
        </h1>
        <div className="mt-12 overflow-x-auto rounded-[20px] border border-[#004553]/18">
          <table className="min-w-[860px] w-full border-collapse bg-[#f3f6f3] text-left">
            <thead>
              <tr>
                <th className="border-b border-[#004553]/18 p-5 text-sm text-[#004553]/70">Metric</th>
                {selected.map((watch) => (
                  <th key={watch.id} className="border-b border-[#004553]/18 p-5">
                    <span className="block text-sm text-[#004553]">{watch.brand}</span>
                    <span className="editorial text-2xl text-[#004553]">{watch.name}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row}>
                  <td className="border-b border-[#004553]/18 p-5 text-sm uppercase text-[#004553]/70">{label(row)}</td>
                  {selected.map((watch) => (
                    <td key={watch.id + row} className="border-b border-[#004553]/18 p-5 text-[#004553]/72">
                      {value(row, watch)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

function label(row: (typeof rows)[number]) {
  return row.replace(/([A-Z])/g, " $1");
}

function value(row: (typeof rows)[number], watch: (typeof watches)[number]) {
  if (row === "price") return formatINR(watch.price);
  if (row === "caseSize") return `${watch.caseSize}mm`;
  if (row === "valueScore" || row === "designScore") return `${watch[row]}/100`;
  return watch[row];
}
