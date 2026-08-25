"use client";

import * as React from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { MonthlyRevenue } from "@/types/earnings";
import { formatCurrency } from "@/lib/formatters";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/Card";

export interface RevenueChartProps {
  data: MonthlyRevenue[];
}

export const RevenueChart: React.FC<RevenueChartProps> = ({ data }) => {
  return (
    <Card className="border-slate-200 bg-white p-6 flex flex-col">
      <CardHeader className="p-0 pb-4">
        <CardTitle className="text-sm font-bold text-slate-950">Monthly Revenue Velocity</CardTitle>
        <CardDescription className="text-pretty">Monthly billing trends and net profit trajectory over the last 6 months.</CardDescription>
      </CardHeader>

      <CardContent className="p-0 pt-2 h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0f172a" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#0f172a" stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
            <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
            <YAxis
              stroke="#94a3b8"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `$${v / 1000}k`}
            />
            <Tooltip
              content={({ active, payload, label }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className="rounded-xl bg-white border border-slate-200 p-3 shadow-xl text-xs space-y-1">
                      <span className="font-bold text-slate-950 block mb-1">{label}</span>
                      <div className="flex items-center gap-2 text-slate-900 font-medium">
                        <span className="h-2 w-2 rounded-full bg-slate-900" />
                        <span>Gross: {formatCurrency(Number(payload[0]?.value) || 0)}</span>
                      </div>
                      <div className="flex items-center gap-2 text-emerald-700 font-medium">
                        <span className="h-2 w-2 rounded-full bg-emerald-500" />
                        <span>Net Profit: {formatCurrency(Number(payload[1]?.value) || 0)}</span>
                      </div>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Area
              type="monotone"
              dataKey="revenue"
              stroke="#0f172a"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorRevenue)"
              name="Revenue"
            />
            <Area
              type="monotone"
              dataKey="netProfit"
              stroke="#10b981"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorProfit)"
              name="Net Profit"
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};
