"use client";

import * as React from "react";
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from "recharts";
import { ServiceRevenue } from "@/types/earnings";
import { formatCurrency } from "@/lib/formatters";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/Card";

export interface RevenueByServiceChartProps {
  data: ServiceRevenue[];
}

const COLORS = ["#0f172a", "#3b82f6", "#10b981", "#8b5cf6"];

export const RevenueByServiceChart: React.FC<RevenueByServiceChartProps> = ({ data }) => {
  return (
    <Card className="border-slate-200 bg-white p-6 flex flex-col">
      <CardHeader className="p-0 pb-2">
        <CardTitle className="text-sm font-bold text-slate-950">Revenue by Discipline</CardTitle>
        <CardDescription className="text-pretty">Service category contribution to aggregate studio billings.</CardDescription>
      </CardHeader>

      <CardContent className="p-0 flex flex-col sm:flex-row items-center justify-between gap-4 h-64">
        <div className="h-full w-full sm:w-1/2">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={80}
                paddingAngle={4}
                dataKey="revenue"
              >
                {data.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const item = payload[0].payload as ServiceRevenue;
                    return (
                      <div className="rounded-xl bg-white border border-slate-200 p-3 shadow-xl text-xs space-y-1">
                        <span className="font-bold text-slate-950 block">{item.service}</span>
                        <span className="text-slate-950 font-mono font-bold block tabular-nums">
                          {formatCurrency(item.revenue)} ({item.percentage}%)
                        </span>
                      </div>
                    );
                  }
                  return null;
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="w-full sm:w-1/2 space-y-2.5 text-xs">
          {data.map((item, idx) => (
            <div key={item.service} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: COLORS[idx % COLORS.length] }}
                />
                <span className="text-slate-700 font-medium truncate max-w-[140px]">{item.service}</span>
              </div>
              <span className="font-mono font-bold text-slate-950 tabular-nums">{item.percentage}%</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
