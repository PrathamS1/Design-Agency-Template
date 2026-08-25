import * as React from "react";
import { DollarSign, TrendingUp, CreditCard, Clock } from "lucide-react";
import { EarningsSummary } from "@/types/earnings";
import { formatCurrency } from "@/lib/formatters";
import { StatCard } from "@/components/dashboard/StatCard";

export interface EarningsOverviewProps {
  summary: EarningsSummary;
}

export const EarningsOverview: React.FC<EarningsOverviewProps> = ({ summary }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      <StatCard
        label="Total Realized Revenue"
        value={formatCurrency(summary.totalRevenue)}
        change="+24% YoY"
        trend="up"
        icon={DollarSign}
        iconColor="text-emerald-400 bg-emerald-500/10 border-emerald-500/20"
      />
      <StatCard
        label="Current Month Revenue"
        value={formatCurrency(summary.monthlyRevenue)}
        change={`+${summary.monthlyGrowthRate}% vs last mo`}
        trend="up"
        icon={TrendingUp}
        iconColor="text-indigo-400 bg-indigo-500/10 border-indigo-500/20"
      />
      <StatCard
        label="Average Deal / Invoice"
        value={formatCurrency(summary.averageInvoiceValue)}
        change="Across all sprints"
        trend="neutral"
        icon={CreditCard}
        iconColor="text-purple-400 bg-purple-500/10 border-purple-500/20"
      />
      <StatCard
        label="Pending / Uncollected"
        value={formatCurrency(summary.outstandingRevenue)}
        change="2 invoices in Net 30"
        trend="neutral"
        icon={Clock}
        iconColor="text-amber-400 bg-amber-500/10 border-amber-500/20"
      />
    </div>
  );
};
