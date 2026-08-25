import { Project } from "@/types/project";
import { getStoreProjects, getStoreClients } from "@/data/store";

export async function getProjectByToken(token: string): Promise<Project | null> {
  const projects = getStoreProjects();
  const project = projects.find((p) => p.shareToken === token);
  if (!project) return null;

  const client = getStoreClients().find((c) => c.id === project.clientId);

  return {
    ...project,
    clientName: client?.name || project.clientName,
    clientCompany: client?.company || project.clientCompany,
  };
}
