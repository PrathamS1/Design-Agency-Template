import * as React from "react";
import { LucideIcon, TrendingUp, TrendingDown } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

export interface StatCardProps {
  label: string;
  value: string | number;
  change?: string;
  trend?: "up" | "down" | "neutral";
  icon: LucideIcon;
  iconColor?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  change,
  trend = "neutral",
  icon: Icon,
  iconColor = "text-indigo-600 bg-indigo-50 border-indigo-100",
}) => {
  return (
    <Card hoverEffect className="p-5 border-slate-200 bg-white">
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs font-semibold text-slate-500">{label}</span>
        <div className={cn("h-9 w-9 rounded-xl border flex items-center justify-center", iconColor)}>
          <Icon className="h-4 w-4" />
        </div>
      </div>

      <div className="flex items-baseline justify-between">
        <h3 className="text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight tabular-nums">{value}</h3>
        {change && (
          <div
            className={cn(
              "flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full border",
              trend === "up" && "text-emerald-700 bg-emerald-50 border-emerald-200",
              trend === "down" && "text-rose-700 bg-rose-50 border-rose-200",
              trend === "neutral" && "text-slate-600 bg-slate-100 border-slate-200"
            )}
          >
            {trend === "up" && <TrendingUp className="h-3 w-3" />}
            {trend === "down" && <TrendingDown className="h-3 w-3" />}
            <span className="tabular-nums">{change}</span>
          </div>
        )}
      </div>
    </Card>
  );
};
