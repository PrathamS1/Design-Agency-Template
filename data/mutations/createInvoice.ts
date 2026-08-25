import { Invoice, InvoiceLineItem, InvoiceStatus } from "@/types/invoice";
import {
  getStoreInvoices,
  setStoreInvoices,
  getStoreClients,
  getStoreProjects,
  getStoreActivity,
  setStoreActivity,
} from "@/data/store";

export interface CreateInvoiceInput {
  clientId: string;
  projectId?: string;
  issueDate: string;
  dueDate: string;
  lineItems: Omit<InvoiceLineItem, "id" | "amount">[];
  taxRate?: number;
  status?: InvoiceStatus;
  notes?: string;
}

export async function createInvoice(input: CreateInvoiceInput): Promise<Invoice> {
  const invoices = getStoreInvoices();
  const clients = getStoreClients();
  const projects = getStoreProjects();

  const client = clients.find((c) => c.id === input.clientId);
  const project = input.projectId ? projects.find((p) => p.id === input.projectId) : undefined;

  const id = `inv_${Date.now()}`;
  const invoiceNumber = `INV-2024-${String(invoices.length + 1).padStart(3, "0")}`;

  const processedLineItems: InvoiceLineItem[] = input.lineItems.map((item, idx) => ({
    id: `li_${id}_${idx + 1}`,
    description: item.description,
    qty: item.qty,
    rate: item.rate,
    amount: item.qty * item.rate,
  }));

  const subtotal = processedLineItems.reduce((sum, item) => sum + item.amount, 0);
  const taxRate = input.taxRate || 0;
  const taxAmount = (subtotal * taxRate) / 100;
  const total = subtotal + taxAmount;
  const status = input.status || "Draft";

  const newInvoice: Invoice = {
    id,
    clientId: input.clientId,
    clientName: client?.name || "Client",
    clientCompany: client?.company || "Company",
    clientEmail: client?.email || "",
    projectId: input.projectId,
    projectName: project?.name,
    invoiceNumber,
    issueDate: input.issueDate,
    dueDate: input.dueDate,
    lineItems: processedLineItems,
    subtotal,
    taxRate,
    taxAmount,
    total,
    status,
    notes: input.notes,
  };

  setStoreInvoices([newInvoice, ...invoices]);

  // Log activity
  const activities = getStoreActivity();
  setStoreActivity([
    {
      id: `act_${Date.now()}`,
      type: status === "Sent" ? "invoice_sent" : "project_created",
      title: `Invoice ${invoiceNumber} Created (${status})`,
      description: `Invoice for ${newInvoice.clientCompany} amounting to $${total.toLocaleString()} generated.`,
      timestamp: new Date().toISOString(),
      invoiceId: id,
      clientId: input.clientId,
      projectId: input.projectId,
    },
    ...activities,
  ]);

  return newInvoice;
}
