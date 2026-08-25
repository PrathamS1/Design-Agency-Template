import { Invoice, InvoiceStatus } from "@/types/invoice";
import {
  getStoreInvoices,
  setStoreInvoices,
  getStoreActivity,
  setStoreActivity,
} from "@/data/store";

export async function updateInvoiceStatus(
  invoiceId: string,
  status: InvoiceStatus
): Promise<Invoice | null> {
  const invoices = getStoreInvoices();
  const invoiceIndex = invoices.findIndex((i) => i.id === invoiceId);

  if (invoiceIndex === -1) return null;

  const currentInvoice = invoices[invoiceIndex];
  const updatedInvoice: Invoice = {
    ...currentInvoice,
    status,
    paidAt: status === "Paid" ? new Date().toISOString() : currentInvoice.paidAt,
  };

  invoices[invoiceIndex] = updatedInvoice;
  setStoreInvoices([...invoices]);

  // Log activity
  const activities = getStoreActivity();
  setStoreActivity([
    {
      id: `act_${Date.now()}`,
      type: status === "Paid" ? "invoice_paid" : "invoice_sent",
      title: `Invoice ${currentInvoice.invoiceNumber} Status Updated`,
      description: `Invoice status changed to ${status}.`,
      timestamp: new Date().toISOString(),
      invoiceId,
      clientId: currentInvoice.clientId,
    },
    ...activities,
  ]);

  return updatedInvoice;
}
