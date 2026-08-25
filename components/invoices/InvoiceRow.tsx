import * as React from "react";
import { Invoice } from "@/types/invoice";
import { formatCurrency, formatDate } from "@/lib/formatters";
import { TableRow, TableCell } from "@/components/ui/Table";
import { InvoiceStatusBadge } from "./InvoiceStatusBadge";

export interface InvoiceRowProps {
  invoice: Invoice;
  onSelect?: (invoice: Invoice) => void;
}

export const InvoiceRow: React.FC<InvoiceRowProps> = ({ invoice, onSelect }) => {
  return (
    <TableRow
      onClick={() => onSelect?.(invoice)}
      className="group cursor-pointer hover:bg-slate-50"
    >
      <TableCell>
        <span className="font-mono font-bold text-slate-950 group-hover:underline transition-colors">
          {invoice.invoiceNumber}
        </span>
      </TableCell>

      <TableCell>
        <div>
          <span className="font-bold text-slate-900 block">{invoice.clientCompany}</span>
          <span className="text-xs text-slate-500 font-normal">{invoice.clientName}</span>
        </div>
      </TableCell>

      <TableCell>
        <span className="text-xs text-slate-700 font-medium truncate max-w-[200px] block">
          {invoice.projectName || "General Sprint Retainer"}
        </span>
      </TableCell>

      <TableCell>
        <InvoiceStatusBadge status={invoice.status} />
      </TableCell>

      <TableCell className="text-xs text-slate-500 tabular-nums">
        {formatDate(invoice.issueDate)}
      </TableCell>

      <TableCell className="text-xs text-slate-500 tabular-nums">
        {formatDate(invoice.dueDate)}
      </TableCell>

      <TableCell className="text-right">
        <span className="font-bold text-slate-950 text-sm tabular-nums">
          {formatCurrency(invoice.total)}
        </span>
      </TableCell>
    </TableRow>
  );
};
