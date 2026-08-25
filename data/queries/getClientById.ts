import { Client } from "@/types/client";
import { getStoreClients, getStoreProjects, getStoreInvoices } from "@/data/store";

export async function getClientById(id: string): Promise<Client | null> {
  const clients = getStoreClients();
  const client = clients.find((c) => c.id === id);
  if (!client) return null;

  const projects = getStoreProjects().filter((p) => p.clientId === id);
  const invoices = getStoreInvoices().filter((i) => i.clientId === id && i.status === "Paid");
  const totalBilled = invoices.reduce((sum, inv) => sum + inv.total, 0);
  const activeProjectsCount = projects.filter((p) => p.status !== "Completed").length;

  return {
    ...client,
    totalBilled: totalBilled > 0 ? totalBilled : client.totalBilled || 0,
    activeProjectsCount,
  };
}
