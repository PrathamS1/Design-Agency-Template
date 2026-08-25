"use client";

import * as React from "react";
import { Invoice } from "@/types/invoice";
import { Table, TableHeader, TableRow, TableHead, TableBody } from "@/components/ui/Table";
import { Tabs } from "@/components/ui/Tabs";
import { EmptyState } from "@/components/ui/EmptyState";
import { Modal } from "@/components/ui/Modal";
import { Search } from "lucide-react";
import { InvoiceRow } from "./InvoiceRow";
import { InvoicePreview } from "./InvoicePreview";
import { InvoiceActions } from "./InvoiceActions";

export interface InvoiceTableProps {
  initialInvoices: Invoice[];
}

export const InvoiceTable: React.FC<InvoiceTableProps> = ({ initialInvoices }) => {
  const [invoices, setInvoices] = React.useState<Invoice[]>(initialInvoices);
  const [search, setSearch] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState("All");
  const [selectedInvoice, setSelectedInvoice] = React.useState<Invoice | null>(null);

  const counts = React.useMemo(() => {
    return {
      all: invoices.length,
      paid: invoices.filter((i) => i.status === "Paid").length,
      sent: invoices.filter((i) => i.status === "Sent").length,
      draft: invoices.filter((i) => i.status === "Draft").length,
      overdue: invoices.filter((i) => i.status === "Overdue").length,
    };
  }, [invoices]);

  const tabs = [
    { id: "All", label: "All Invoices", count: counts.all },
    { id: "Sent", label: "Sent", count: counts.sent },
    { id: "Paid", label: "Paid", count: counts.paid },
    { id: "Draft", label: "Draft", count: counts.draft },
    { id: "Overdue", label: "Overdue", count: counts.overdue },
  ];

  const filteredInvoices = React.useMemo(() => {
    return invoices.filter((inv) => {
      const matchesStatus = statusFilter === "All" || inv.status === statusFilter;
      const query = search.toLowerCase();
      const matchesSearch =
        !search ||
        inv.invoiceNumber.toLowerCase().includes(query) ||
        (inv.clientCompany && inv.clientCompany.toLowerCase().includes(query)) ||
        (inv.clientName && inv.clientName.toLowerCase().includes(query)) ||
        (inv.projectName && inv.projectName.toLowerCase().includes(query));
      return matchesStatus && matchesSearch;
    });
  }, [invoices, search, statusFilter]);

  const handleStatusUpdated = (updated: Invoice) => {
    setInvoices((prev) => prev.map((i) => (i.id === updated.id ? updated : i)));
    setSelectedInvoice(updated);
  };

  return (
    <div className="space-y-4">
      {/* Filters Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <Tabs tabs={tabs} activeTab={statusFilter} onChange={setStatusFilter} />

        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search invoice #, client, project..."
            className="w-full bg-white border border-slate-300 rounded-xl pl-9 pr-4 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-900 focus:ring-1 focus:ring-slate-900 transition-colors shadow-2xs"
          />
        </div>
      </div>

      {/* Table */}
      {filteredInvoices.length === 0 ? (
        <EmptyState
          title="No invoices found"
          description="No records match your current filter criteria."
          actionLabel="Clear Filters"
          onAction={() => {
            setSearch("");
            setStatusFilter("All");
          }}
        />
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Invoice #</TableHead>
              <TableHead>Client</TableHead>
              <TableHead>Project</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Issue Date</TableHead>
              <TableHead>Due Date</TableHead>
              <TableHead className="text-right">Total Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredInvoices.map((invoice) => (
              <InvoiceRow
                key={invoice.id}
                invoice={invoice}
                onSelect={(inv) => setSelectedInvoice(inv)}
              />
            ))}
          </TableBody>
        </Table>
      )}

      {/* Invoice Detail Modal */}
      {selectedInvoice && (
        <Modal
          isOpen={Boolean(selectedInvoice)}
          onClose={() => setSelectedInvoice(null)}
          title={`Invoice ${selectedInvoice.invoiceNumber}`}
          maxWidth="xl"
        >
          <div className="space-y-6">
            <InvoicePreview invoice={selectedInvoice} />
            <InvoiceActions
              invoice={selectedInvoice}
              onStatusUpdated={handleStatusUpdated}
            />
          </div>
        </Modal>
      )}
    </div>
  );
};
