import { Invoice } from "@/types/invoice";
import { getStoreInvoices, getStoreClients, getStoreProjects } from "@/data/store";

export interface GetInvoicesFilter {
  clientId?: string;
  projectId?: string;
  status?: string;
  search?: string;
}

export async function getInvoices(filter?: GetInvoicesFilter): Promise<Invoice[]> {
  const invoices = getStoreInvoices();
  const clients = getStoreClients();
  const projects = getStoreProjects();

  let result = invoices.map((inv) => {
    const client = clients.find((c) => c.id === inv.clientId);
    const project = projects.find((p) => p.id === inv.projectId);
    return {
      ...inv,
      clientName: client?.name || inv.clientName || "Unknown Client",
      clientCompany: client?.company || inv.clientCompany || "Unknown Company",
      clientEmail: client?.email || inv.clientEmail || "",
      projectName: project?.name || inv.projectName || "",
    };
  });

  if (filter?.clientId) {
    result = result.filter((i) => i.clientId === filter.clientId);
  }

  if (filter?.projectId) {
    result = result.filter((i) => i.projectId === filter.projectId);
  }

  if (filter?.status && filter.status !== "All") {
    result = result.filter((i) => i.status === filter.status);
  }

  if (filter?.search) {
    const query = filter.search.toLowerCase();
    result = result.filter(
      (i) =>
        i.invoiceNumber.toLowerCase().includes(query) ||
        (i.clientName && i.clientName.toLowerCase().includes(query)) ||
        (i.clientCompany && i.clientCompany.toLowerCase().includes(query))
    );
  }

  return result;
}
