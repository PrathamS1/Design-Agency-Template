import { getEarningsSummary } from "@/data/queries/getEarningsSummary";
import { EarningsOverview } from "@/components/earnings/EarningsOverview";
import { RevenueChart } from "@/components/earnings/RevenueChart";
import { RevenueByClientChart } from "@/components/earnings/RevenueByClientChart";
import { RevenueByServiceChart } from "@/components/earnings/RevenueByServiceChart";

export default async function EarningsPage() {
  const summary = await getEarningsSummary();

  return (
    <div className="space-y-8 max-w-full">
      <div className="pb-6 border-b border-slate-200">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight text-balance">
          Financial & Earnings Intelligence
        </h1>
        <p className="text-xs text-slate-500 mt-1 font-normal text-pretty">
          Historical cash collections, client revenue concentrations, and service discipline analytics.
        </p>
      </div>

      <EarningsOverview summary={summary} />

      <div className="space-y-6">
        <RevenueChart data={summary.monthlyTrend} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <RevenueByClientChart data={summary.revenueByClient} />
          <RevenueByServiceChart data={summary.revenueByService} />
        </div>
      </div>
    </div>
  );
}
