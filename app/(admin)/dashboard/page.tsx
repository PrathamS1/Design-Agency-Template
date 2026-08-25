import { Users, FolderKanban, ReceiptText, DollarSign } from "lucide-react";
import { getClients } from "@/data/queries/getClients";
import { getProjects } from "@/data/queries/getProjects";
import { getInvoices } from "@/data/queries/getInvoices";
import { getEarningsSummary } from "@/data/queries/getEarningsSummary";
import { getActivity } from "@/data/queries/getActivity";
import { formatCurrency } from "@/lib/formatters";
import { StatCard } from "@/components/dashboard/StatCard";
import { QuickActions } from "@/components/dashboard/QuickActions";
import { RecentActivityFeed } from "@/components/dashboard/RecentActivityFeed";
import { UpcomingDeadlines } from "@/components/dashboard/UpcomingDeadlines";

export default async function DashboardPage() {
  const [clients, projects, invoices, earnings, activities] = await Promise.all([
    getClients(),
    getProjects(),
    getInvoices(),
    getEarningsSummary(),
    getActivity(),
  ]);

  const activeClientsCount = clients.filter((c) => c.status === "Active").length;
  const inProgressProjectsCount = projects.filter(
    (p) => p.status === "In Progress" || p.status === "Review"
  ).length;
  const outstandingInvoices = invoices.filter(
    (i) => i.status === "Sent" || i.status === "Overdue"
  );
  const outstandingTotal = outstandingInvoices.reduce((sum, i) => sum + i.total, 0);

  return (
    <div className="space-y-8 max-w-full">
      {/* Top Banner / Welcome & Quick Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight text-balance">
            Agency Overview
          </h1>
          <p className="text-xs text-slate-500 mt-1 font-normal text-pretty">
            Real-time telemetry across active design sprints, clients, and cash flow.
          </p>
        </div>

        <QuickActions />
      </div>

      {/* 4 Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          label="Active Retainer Clients"
          value={activeClientsCount}
          change="+2 this quarter"
          trend="up"
          icon={Users}
          iconColor="text-indigo-600 bg-indigo-50 border-indigo-100"
        />
        <StatCard
          label="Sprints In Progress"
          value={inProgressProjectsCount}
          change="3 awaiting review"
          trend="neutral"
          icon={FolderKanban}
          iconColor="text-amber-600 bg-amber-50 border-amber-100"
        />
        <StatCard
          label="Outstanding Receivables"
          value={formatCurrency(outstandingTotal)}
          change={`${outstandingInvoices.length} invoices pending`}
          trend={outstandingTotal > 20000 ? "down" : "neutral"}
          icon={ReceiptText}
          iconColor="text-rose-600 bg-rose-50 border-rose-100"
        />
        <StatCard
          label="Monthly Revenue"
          value={formatCurrency(earnings.monthlyRevenue)}
          change={`+${earnings.monthlyGrowthRate}% vs last mo`}
          trend="up"
          icon={DollarSign}
          iconColor="text-emerald-600 bg-emerald-50 border-emerald-100"
        />
      </div>

      {/* Feeds: Activity & Milestones */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecentActivityFeed activities={activities} />
        <UpcomingDeadlines projects={projects} />
      </div>
    </div>
  );
}
