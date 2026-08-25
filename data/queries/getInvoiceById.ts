import { Invoice } from "@/types/invoice";
import { getStoreInvoices, getStoreClients, getStoreProjects } from "@/data/store";

export async function getInvoiceById(id: string): Promise<Invoice | null> {
  const invoices = getStoreInvoices();
  const invoice = invoices.find((i) => i.id === id);
  if (!invoice) return null;

  const client = getStoreClients().find((c) => c.id === invoice.clientId);
  const project = getStoreProjects().find((p) => p.id === invoice.projectId);

  return {
    ...invoice,
    clientName: client?.name || invoice.clientName,
    clientCompany: client?.company || invoice.clientCompany,
    clientEmail: client?.email || invoice.clientEmail,
    projectName: project?.name || invoice.projectName,
  };
}
