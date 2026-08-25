"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Sparkles, Eye } from "lucide-react";
import { Client } from "@/types/client";
import { Project } from "@/types/project";
import { Invoice } from "@/types/invoice";
import { createInvoice } from "@/data/mutations/createInvoice";
import { ROUTES } from "@/lib/constants";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { ClientSelector } from "./ClientSelector";
import { InvoiceLineItemsEditor, LineItemDraft } from "./InvoiceLineItemsEditor";
import { InvoiceSummary } from "./InvoiceSummary";
import { InvoicePreview } from "./InvoicePreview";

export interface NewInvoiceFormProps {
  clients: Client[];
  projects: Project[];
}

export const NewInvoiceForm: React.FC<NewInvoiceFormProps> = ({ clients, projects }) => {
  const router = useRouter();
  const [selectedClientId, setSelectedClientId] = React.useState(clients[0]?.id || "");
  const [selectedProjectId, setSelectedProjectId] = React.useState<string>("");
  const [issueDate, setIssueDate] = React.useState(new Date().toISOString().split("T")[0]);
  const [dueDate, setDueDate] = React.useState(
    new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0]
  );
  const [lineItems, setLineItems] = React.useState<LineItemDraft[]>([
    { description: "Sprint Retainer & Product Architecture", qty: 1, rate: 12000 },
  ]);
  const [showPreview, setShowPreview] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);

  const subtotal = lineItems.reduce((sum, item) => sum + item.qty * item.rate, 0);
  const client = clients.find((c) => c.id === selectedClientId);
  const project = projects.find((p) => p.id === selectedProjectId);

  const handleSave = async (status: "Draft" | "Sent") => {
    setIsLoading(true);
    await createInvoice({
      clientId: selectedClientId,
      projectId: selectedProjectId || undefined,
      issueDate,
      dueDate,
      lineItems,
      status,
    });
    setIsLoading(false);
    router.push(ROUTES.INVOICES);
  };

  const previewInvoice: Invoice = {
    id: "temp_preview",
    clientId: selectedClientId,
    clientName: client?.name,
    clientCompany: client?.company,
    clientEmail: client?.email,
    projectId: selectedProjectId || undefined,
    projectName: project?.name,
    invoiceNumber: "INV-2024-DRAFT",
    issueDate,
    dueDate,
    lineItems: lineItems.map((item, idx) => ({
      id: `prev_${idx}`,
      description: item.description,
      qty: item.qty,
      rate: item.rate,
      amount: item.qty * item.rate,
    })),
    subtotal,
    total: subtotal,
    status: "Draft",
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setShowPreview(!showPreview)}
          className="gap-1.5 font-semibold"
        >
          <Eye className="h-4 w-4" />
          <span>{showPreview ? "Back to Editor" : "Live Document Preview"}</span>
        </Button>
      </div>

      {showPreview ? (
        <InvoicePreview invoice={previewInvoice} />
      ) : (
        <Card className="p-6 sm:p-8 border-slate-200 bg-white space-y-6">
          <ClientSelector
            clients={clients}
            projects={projects}
            selectedClientId={selectedClientId}
            onClientChange={setSelectedClientId}
            selectedProjectId={selectedProjectId}
            onProjectChange={setSelectedProjectId}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input label="Issue Date" type="date" value={issueDate} onChange={(e) => setIssueDate(e.target.value)} />
            <Input label="Due Date" type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
          </div>

          <InvoiceLineItemsEditor items={lineItems} onChange={setLineItems} />

          <div className="pt-4 border-t border-slate-100">
            <InvoiceSummary subtotal={subtotal} total={subtotal} />
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-6 border-t border-slate-100">
            <Button type="button" variant="outline" size="md" isLoading={isLoading} onClick={() => handleSave("Draft")}>
              Save as Draft
            </Button>
            <Button type="button" variant="primary" size="md" isLoading={isLoading} onClick={() => handleSave("Sent")} className="gap-1.5 font-semibold shadow-sm">
              <Sparkles className="h-4 w-4" />
              <span>Create & Mark as Sent</span>
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
};
