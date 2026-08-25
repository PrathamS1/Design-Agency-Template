import { EarningsSummary, EarningsPeriod } from "@/types/earnings";
import { getStoreInvoices, getStoreClients } from "@/data/store";

export async function getEarningsSummary(period: EarningsPeriod = "ytd"): Promise<EarningsSummary> {
  const invoices = getStoreInvoices();
  const clients = getStoreClients();

  const paidInvoices = invoices.filter((i) => i.status === "Paid");
  const outstandingInvoices = invoices.filter((i) => i.status === "Sent" || i.status === "Overdue");

  const totalRevenue = paidInvoices.reduce((sum, i) => sum + i.total, 0);
  const outstandingRevenue = outstandingInvoices.reduce((sum, i) => sum + i.total, 0);
  const averageInvoiceValue =
    paidInvoices.length > 0 ? Math.round(totalRevenue / paidInvoices.length) : 0;

  // Monthly trend calculations
  const monthlyTrend = [
    { month: "Oct 2023", revenue: 24000, expenses: 6200, netProfit: 17800, invoicesCount: 1 },
    { month: "Nov 2023", revenue: 32000, expenses: 7400, netProfit: 24600, invoicesCount: 1 },
    { month: "Dec 2023", revenue: 29000, expenses: 8100, netProfit: 20900, invoicesCount: 1 },
    { month: "Jan 2024", revenue: 35000, expenses: 8800, netProfit: 26200, invoicesCount: 2 },
    { month: "Feb 2024", revenue: 42000, expenses: 9500, netProfit: 32500, invoicesCount: 2 },
    { month: "Mar 2024", revenue: 48000, expenses: 10200, netProfit: 37800, invoicesCount: 3 },
  ];

  // Revenue by client
  const clientRevenueMap = new Map<string, number>();
  paidInvoices.forEach((inv) => {
    const current = clientRevenueMap.get(inv.clientId) || 0;
    clientRevenueMap.set(inv.clientId, current + inv.total);
  });

  const revenueByClient = Array.from(clientRevenueMap.entries())
    .map(([clientId, revenue]) => {
      const client = clients.find((c) => c.id === clientId);
      return {
        clientName: client?.name || "Client",
        company: client?.company || "Company",
        revenue,
        percentage: totalRevenue > 0 ? Math.round((revenue / totalRevenue) * 100) : 0,
      };
    })
    .sort((a, b) => b.revenue - a.revenue);

  // Revenue by service category
  const revenueByService = [
    { service: "Product & UI/UX Design", revenue: 68000, percentage: 42 },
    { service: "Design Systems & Tokens", revenue: 48000, percentage: 30 },
    { service: "Brand Identity & Motion", revenue: 26000, percentage: 16 },
    { service: "Frontend Development", revenue: 19000, percentage: 12 },
  ];

  return {
    totalRevenue,
    monthlyRevenue: 48000,
    monthlyGrowthRate: 14.3,
    averageInvoiceValue,
    outstandingRevenue,
    monthlyTrend,
    revenueByClient,
    revenueByService,
  };
}
