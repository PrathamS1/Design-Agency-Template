/**
 * Invoice data model types.
 */

export type InvoiceStatus = "Draft" | "Sent" | "Paid" | "Overdue";

export interface InvoiceLineItem {
  id: string;
  description: string;
  qty: number;
  rate: number;
  amount: number;
}

export interface Invoice {
  id: string;
  clientId: string;
  clientName?: string;
  clientCompany?: string;
  clientEmail?: string;
  projectId?: string;
  projectName?: string;
  invoiceNumber: string;
  issueDate: string;
  dueDate: string;
  lineItems: InvoiceLineItem[];
  subtotal: number;
  taxRate?: number;
  taxAmount?: number;
  total: number;
  status: InvoiceStatus;
  notes?: string;
  paidAt?: string;
}
