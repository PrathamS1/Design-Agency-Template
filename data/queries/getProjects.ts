import { Project } from "@/types/project";
import { getStoreProjects, getStoreClients } from "@/data/store";

export interface GetProjectsFilter {
  clientId?: string;
  status?: string;
  search?: string;
}

export async function getProjects(filter?: GetProjectsFilter): Promise<Project[]> {
  const projects = getStoreProjects();
  const clients = getStoreClients();

  let result = projects.map((p) => {
    const client = clients.find((c) => c.id === p.clientId);
    return {
      ...p,
      clientName: client?.name || p.clientName || "Unknown Client",
      clientCompany: client?.company || p.clientCompany || "Unknown Company",
    };
  });

  if (filter?.clientId) {
    result = result.filter((p) => p.clientId === filter.clientId);
  }

  if (filter?.status && filter.status !== "All") {
    result = result.filter((p) => p.status === filter.status);
  }

  if (filter?.search) {
    const query = filter.search.toLowerCase();
    result = result.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        (p.clientCompany && p.clientCompany.toLowerCase().includes(query)) ||
        (p.clientName && p.clientName.toLowerCase().includes(query))
    );
  }

  return result;
}
