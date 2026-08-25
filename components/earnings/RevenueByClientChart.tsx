"use client";

import * as React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
} from "recharts";
import { ClientRevenue } from "@/types/earnings";
import { formatCurrency } from "@/lib/formatters";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/Card";

export interface RevenueByClientChartProps {
  data: ClientRevenue[];
}

const COLORS = ["#0f172a", "#334155", "#475569", "#64748b", "#94a3b8"];

export const RevenueByClientChart: React.FC<RevenueByClientChartProps> = ({ data }) => {
  return (
    <Card className="border-slate-200 bg-white p-6 flex flex-col">
      <CardHeader className="p-0 pb-4">
        <CardTitle className="text-sm font-bold text-slate-950">Revenue by Client</CardTitle>
        <CardDescription className="text-pretty">Breakdown of collected earnings across key client accounts.</CardDescription>
      </CardHeader>

      <CardContent className="p-0 pt-2 h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            layout="vertical"
            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
          >
            <XAxis
              type="number"
              stroke="#94a3b8"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `$${v / 1000}k`}
            />
            <YAxis
              type="category"
              dataKey="company"
              stroke="#94a3b8"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              width={100}
            />
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const item = payload[0].payload as ClientRevenue;
                  return (
                    <div className="rounded-xl bg-white border border-slate-200 p-3 shadow-xl text-xs space-y-1">
                      <span className="font-bold text-slate-950 block">{item.company}</span>
                      <span className="text-slate-500 block">{item.clientName}</span>
                      <span className="text-slate-950 font-mono font-bold block pt-1 tabular-nums">
                        {formatCurrency(item.revenue)} ({item.percentage}%)
                      </span>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Bar dataKey="revenue" radius={[0, 6, 6, 0]}>
              {data.map((_, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};
