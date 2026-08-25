/**
 * Earnings analysis and financial reporting types.
 */

export interface MonthlyRevenue {
  month: string;
  revenue: number;
  expenses: number;
  netProfit: number;
  invoicesCount: number;
}

export interface ClientRevenue {
  clientName: string;
  company: string;
  revenue: number;
  percentage: number;
}

export interface ServiceRevenue {
  service: string;
  revenue: number;
  percentage: number;
}

export interface EarningsSummary {
  totalRevenue: number;
  monthlyRevenue: number;
  monthlyGrowthRate: number; // e.g. +14.5%
  averageInvoiceValue: number;
  outstandingRevenue: number;
  monthlyTrend: MonthlyRevenue[];
  revenueByClient: ClientRevenue[];
  revenueByService: ServiceRevenue[];
}

export type EarningsPeriod = "ytd" | "last_6_months" | "last_quarter" | "all_time";
