import { Client } from "@/types/client";
import { getStoreClients, getStoreProjects } from "@/data/store";

export interface GetClientsFilter {
  search?: string;
  status?: string;
}

export async function getClients(filter?: GetClientsFilter): Promise<Client[]> {
  const clients = getStoreClients();
  const projects = getStoreProjects();

  let result = clients.map((client) => {
    const activeProjects = projects.filter(
      (p) => p.clientId === client.id && p.status !== "Completed"
    );
    return {
      ...client,
      activeProjectsCount: activeProjects.length,
    };
  });

  if (filter?.status && filter.status !== "All") {
    result = result.filter((c) => c.status === filter.status);
  }

  if (filter?.search) {
    const query = filter.search.toLowerCase();
    result = result.filter(
      (c) =>
        c.name.toLowerCase().includes(query) ||
        c.company.toLowerCase().includes(query) ||
        c.email.toLowerCase().includes(query)
    );
  }

  return result;
}
