import * as React from "react";
import { Invoice } from "@/types/invoice";
import { formatCurrency, formatDate } from "@/lib/formatters";
import { siteConfig } from "@/content/site-config";
import { InvoiceStatusBadge } from "./InvoiceStatusBadge";

export interface InvoicePreviewProps {
  invoice: Invoice;
}

export const InvoicePreview: React.FC<InvoicePreviewProps> = ({ invoice }) => {
  return (
    <div className="bg-white text-slate-900 p-8 sm:p-10 rounded-2xl border border-slate-200 shadow-md max-w-3xl mx-auto print:bg-white print:text-black print:p-0 print:border-0 print:shadow-none">
      {/* Studio Header & Status */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 pb-8 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xl font-bold text-slate-950">{siteConfig.name}</span>
          </div>
          <p className="text-xs text-slate-500">{siteConfig.tagline}</p>
          <p className="text-xs text-slate-500">{siteConfig.location}</p>
          <p className="text-xs text-slate-800 font-semibold mt-1">{siteConfig.email}</p>
        </div>

        <div className="text-left sm:text-right flex flex-col items-start sm:items-end">
          <div className="mb-2">
            <InvoiceStatusBadge status={invoice.status} />
          </div>
          <span className="text-xl font-mono font-bold text-slate-950 block">
            {invoice.invoiceNumber}
          </span>
          <span className="text-xs text-slate-500 mt-1 tabular-nums">
            Issued: {formatDate(invoice.issueDate)}
          </span>
          <span className="text-xs text-slate-500 tabular-nums">
            Due: {formatDate(invoice.dueDate)}
          </span>
        </div>
      </div>

      {/* Bill To Info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-6 border-b border-slate-200 text-xs">
        <div>
          <span className="font-bold uppercase tracking-wider text-slate-400 block mb-1">
            Billed To
          </span>
          <p className="text-sm font-bold text-slate-950">{invoice.clientCompany}</p>
          <p className="text-slate-700 font-medium">{invoice.clientName}</p>
          {invoice.clientEmail && (
            <p className="text-slate-500">{invoice.clientEmail}</p>
          )}
        </div>

        {invoice.projectName && (
          <div>
            <span className="font-bold uppercase tracking-wider text-slate-400 block mb-1">
              Project Reference
            </span>
            <p className="text-sm font-bold text-slate-950">{invoice.projectName}</p>
          </div>
        )}
      </div>

      {/* Line Items Table */}
      <div className="py-6 border-b border-slate-200">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-200 text-slate-400 pb-2">
              <th className="pb-3 font-bold uppercase tracking-wider">Description</th>
              <th className="pb-3 text-center font-bold uppercase tracking-wider w-16">Qty</th>
              <th className="pb-3 text-right font-bold uppercase tracking-wider w-28">Rate</th>
              <th className="pb-3 text-right font-bold uppercase tracking-wider w-28">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {invoice.lineItems.map((item) => (
              <tr key={item.id}>
                <td className="py-3 text-slate-800 pr-4 font-normal text-pretty">{item.description}</td>
                <td className="py-3 text-center text-slate-600 font-mono tabular-nums">{item.qty}</td>
                <td className="py-3 text-right text-slate-600 font-mono tabular-nums">
                  {formatCurrency(item.rate)}
                </td>
                <td className="py-3 text-right text-slate-950 font-mono font-bold tabular-nums">
                  {formatCurrency(item.amount)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Summary */}
      <div className="pt-6 flex flex-col sm:flex-row justify-between items-start gap-6 text-xs">
        <div className="max-w-xs">
          <span className="font-bold uppercase tracking-wider text-slate-400 block mb-1">
            Payment Notes
          </span>
          <p className="text-slate-500 leading-relaxed font-normal text-pretty">
            {invoice.notes || "Wire Transfer details: Routing # 121000358, Account # 4892837492. Payment due within 30 days."}
          </p>
        </div>

        <div className="w-full sm:w-64 space-y-2">
          <div className="flex justify-between text-slate-600">
            <span>Subtotal:</span>
            <span className="font-mono tabular-nums">{formatCurrency(invoice.subtotal)}</span>
          </div>
          {invoice.taxAmount !== undefined && invoice.taxAmount > 0 && (
            <div className="flex justify-between text-slate-600">
              <span>Tax ({invoice.taxRate}%):</span>
              <span className="font-mono tabular-nums">{formatCurrency(invoice.taxAmount)}</span>
            </div>
          )}
          <div className="flex justify-between text-base font-bold text-slate-950 pt-2 border-t border-slate-200">
            <span>Total:</span>
            <span className="font-mono text-slate-950 tabular-nums">
              {formatCurrency(invoice.total)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
