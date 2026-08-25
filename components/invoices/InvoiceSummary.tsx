import * as React from "react";
import { formatCurrency } from "@/lib/formatters";

export interface InvoiceSummaryProps {
  subtotal: number;
  taxRate?: number;
  taxAmount?: number;
  total: number;
}

export const InvoiceSummary: React.FC<InvoiceSummaryProps> = ({
  subtotal,
  taxRate = 0,
  taxAmount = 0,
  total,
}) => {
  return (
    <div className="flex flex-col gap-2.5 w-full sm:w-72 ml-auto text-xs">
      <div className="flex items-center justify-between text-slate-500">
        <span>Subtotal:</span>
        <span className="font-semibold text-slate-900 tabular-nums">{formatCurrency(subtotal)}</span>
      </div>

      {taxRate > 0 && (
        <div className="flex items-center justify-between text-slate-500">
          <span>Estimated Tax ({taxRate}%):</span>
          <span className="font-semibold text-slate-900 tabular-nums">{formatCurrency(taxAmount)}</span>
        </div>
      )}

      <div className="flex items-center justify-between pt-3 border-t border-slate-200 text-sm font-bold text-slate-950">
        <span>Total Amount Due:</span>
        <span className="text-base text-slate-950 font-mono tabular-nums">{formatCurrency(total)}</span>
      </div>
    </div>
  );
};
