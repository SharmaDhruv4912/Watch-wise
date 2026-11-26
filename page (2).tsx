import type { Metadata } from "next";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  description:
    "Admin surface for watches, guides, consultations, users, analytics and affiliate management.",
};

export default async function AdminPage() {
  await requireAdmin();

  const [consultations, paymentSummary, userCount, affiliateSummary] = await Promise.all([
    prisma.consultation.findMany({
      orderBy: { createdAt: "desc" },
      take: 12,
      include: {
        payments: {
          orderBy: { createdAt: "desc" },
          take: 1,
        },
      },
    }),
    prisma.payment.groupBy({
      by: ["status"],
      _sum: { amount: true },
      _count: { id: true },
    }),
    prisma.user.count(),
    prisma.affiliateLink.aggregate({
      _sum: { clicks: true },
      _count: { id: true },
    }),
  ]);

  const capturedRevenue =
    paymentSummary.find((item) => item.status === "CAPTURED")?._sum.amount ?? 0;
  const paidConsultations = consultations.filter((item) => item.status === "PAID").length;
  const openConsultations = consultations.filter((item) => item.status === "LEAD").length;

  const affiliateClicks = affiliateSummary._sum.clicks ?? 0;

  const metrics = [
    { label: "Captured revenue", value: formatPaise(capturedRevenue), delta: "Razorpay" },
    { label: "Affiliate clicks", value: String(affiliateClicks), delta: `${affiliateSummary._count.id} links` },
    { label: "Paid consults", value: String(paidConsultations), delta: `${openConsultations} open leads` },
    { label: "Users", value: String(userCount), delta: "Clerk sync" },
  ];

  return (
    <main className="px-4 py-28 sm:px-6 lg:px-8">
      <section className="mx-auto max-w-7xl">
        <p className="text-xs uppercase text-[#004553]">Operator cockpit</p>
        <h1 className="editorial mt-4 text-6xl leading-none text-[#004553]">Admin dashboard</h1>
        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {metrics.map((metric) => (
            <div key={metric.label} className="noise-panel rounded-[20px] p-5">
              <p className="text-sm text-[#004553]/70">{metric.label}</p>
              <div className="mt-6 flex items-end justify-between">
                <span className="editorial text-4xl text-[#004553]">{metric.value}</span>
                <span className="text-sm text-[#1f7a5c]">{metric.delta}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-[1fr_360px]">
          <div className="noise-panel overflow-hidden rounded-[20px]">
            <div className="border-b border-[#004553]/18 p-6">
              <h2 className="editorial text-4xl text-[#004553]">Consultation pipeline</h2>
              <p className="mt-2 text-sm text-[#004553]/70">
                New leads, payment state and buyer notes from the live site.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-[860px] w-full text-left text-sm">
                <thead className="text-xs uppercase text-[#004553]/70">
                  <tr>
                    <th className="px-6 py-4">Buyer</th>
                    <th className="px-6 py-4">Budget</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Payment</th>
                    <th className="px-6 py-4">Created</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#004553]/18">
                  {consultations.map((consultation) => {
                    const payment = consultation.payments[0];

                    return (
                      <tr key={consultation.id} className="text-[#004553]/70">
                        <td className="px-6 py-4">
                          <span className="block text-[#004553]">{consultation.name}</span>
                          <span className="text-xs text-[#004553]/70">{consultation.email}</span>
                        </td>
                        <td className="px-6 py-4">{consultation.budget}</td>
                        <td className="px-6 py-4">{consultation.status}</td>
                        <td className="px-6 py-4">
                          {payment ? `${payment.status} / ${formatPaise(payment.amount)}` : "No order"}
                        </td>
                        <td className="px-6 py-4">
                          {new Intl.DateTimeFormat("en-IN", {
                            dateStyle: "medium",
                            timeStyle: "short",
                          }).format(consultation.createdAt)}
                        </td>
                      </tr>
                    );
                  })}
                  {consultations.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-6 py-10 text-center text-[#004553]/70">
                        No consultation leads yet.
                      </td>
                    </tr>
                  ) : null}
                </tbody>
              </table>
            </div>
          </div>

          <div className="noise-panel rounded-[20px] p-6">
            <h2 className="editorial text-4xl text-[#004553]">Work queue</h2>
            <div className="mt-8 grid gap-3">
              {[
                "Call paid leads within 24 hours",
                "Send shortlist after consultation",
                "Review failed payment attempts",
                "Publish one buying guide this week",
              ].map((item) => (
                <label
                  key={item}
                  className="flex items-center gap-3 rounded-2xl border border-[#004553]/18 p-4 text-sm text-[#004553]/70"
                >
                  <input type="checkbox" className="accent-[#004553]" />
                  {item}
                </label>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function formatPaise(value: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value / 100);
}
