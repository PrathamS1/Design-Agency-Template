"use client";

import * as React from "react";
import { Send, CheckCircle2, Printer } from "lucide-react";
import { Invoice, InvoiceStatus } from "@/types/invoice";
import { updateInvoiceStatus } from "@/data/mutations/updateInvoiceStatus";
import { Button } from "@/components/ui/Button";

export interface InvoiceActionsProps {
  invoice: Invoice;
  onStatusUpdated?: (updated: Invoice) => void;
}

export const InvoiceActions: React.FC<InvoiceActionsProps> = ({ invoice, onStatusUpdated }) => {
  const [currentStatus, setCurrentStatus] = React.useState<InvoiceStatus>(invoice.status);
  const [isLoading, setIsLoading] = React.useState(false);

  const handleUpdateStatus = async (status: InvoiceStatus) => {
    setIsLoading(true);
    const updated = await updateInvoiceStatus(invoice.id, status);
    if (updated) {
      setCurrentStatus(updated.status);
      onStatusUpdated?.(updated);
    }
    setIsLoading(false);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200">
      <div className="flex items-center gap-2">
        {currentStatus !== "Paid" && (
          <Button
            type="button"
            size="sm"
            variant="secondary"
            isLoading={isLoading}
            onClick={() => handleUpdateStatus("Paid")}
            className="gap-1.5 font-semibold text-emerald-700 bg-emerald-50 border-emerald-200 hover:bg-emerald-100"
          >
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            <span>Mark as Paid</span>
          </Button>
        )}

        {currentStatus === "Draft" && (
          <Button
            type="button"
            size="sm"
            variant="outline"
            isLoading={isLoading}
            onClick={() => handleUpdateStatus("Sent")}
            className="gap-1.5 font-semibold"
          >
            <Send className="h-4 w-4" />
            <span>Mark as Sent</span>
          </Button>
        )}
      </div>

      <div className="flex items-center gap-2">
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={handlePrint}
          className="gap-1.5 font-semibold"
        >
          <Printer className="h-4 w-4" />
          <span>Print / PDF Export</span>
        </Button>
      </div>
    </div>
  );
};
