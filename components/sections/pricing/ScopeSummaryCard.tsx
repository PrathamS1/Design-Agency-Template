import * as React from "react";
import Link from "next/link";
import { Clock, Layers, ArrowRight } from "lucide-react";
import { formatCurrency } from "@/lib/formatters";
import { ROUTES } from "@/lib/constants";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export interface ScopeSummaryCardProps {
  totalWeeks: number;
  totalPrice: number;
  selectedCount: number;
  totalCount: number;
}

export const ScopeSummaryCard: React.FC<ScopeSummaryCardProps> = ({
  totalWeeks,
  totalPrice,
  selectedCount,
  totalCount,
}) => {
  return (
    <div className="lg:col-span-5 sticky top-24">
      <Card className="p-8 bg-white text-slate-900 border-slate-200/90 shadow-md">
        <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-6 pb-3 border-b border-slate-100">
          <span className="font-bold text-slate-900 uppercase">Estimated Sprint Allocation</span>
          <span>EST. SUMMARY</span>
        </div>

        <div className="space-y-4 mb-6 pb-6 border-b border-slate-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-slate-600 text-xs font-medium">
              <Clock className="h-4 w-4 text-slate-400" />
              <span>Projected Delivery:</span>
            </div>
            <span className="text-base font-extrabold text-slate-950 font-mono tabular-nums">
              {totalWeeks.toFixed(1)} Weeks
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-slate-600 text-xs font-medium">
              <Layers className="h-4 w-4 text-slate-400" />
              <span>Modules Selected:</span>
            </div>
            <span className="text-xs font-bold text-slate-900 font-mono tabular-nums">
              {selectedCount} of {totalCount}
            </span>
          </div>
        </div>

        <div className="mb-6">
          <span className="text-xs text-slate-500 font-medium block mb-1">
            Fixed Capital Allocation:
          </span>
          <span className="text-4xl font-extrabold text-slate-950 tracking-tight font-sans tabular-nums">
            {formatCurrency(totalPrice)}
          </span>
          <span className="text-xs text-slate-500 block mt-1 leading-relaxed">
            Includes full intellectual property transfer, design tokens, and revision iterations.
          </span>
        </div>

        <Link href={ROUTES.CONTACT} className="block w-full">
          <Button variant="primary" size="md" className="w-full justify-center gap-2 font-semibold shadow-xs">
            <span>Initiate This Sprint Scope</span>
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </Card>
    </div>
  );
};
