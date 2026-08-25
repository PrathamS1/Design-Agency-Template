import { Project } from "@/types/project";
import { generateShareToken } from "@/lib/tokens";
import {
  getStoreProjects,
  setStoreProjects,
  getStoreActivity,
  setStoreActivity,
  getStoreClients,
} from "@/data/store";

export interface CreateProjectInput {
  clientId: string;
  name: string;
  scope: string;
  deadline: string;
  budget?: number;
}

export async function createProject(input: CreateProjectInput): Promise<Project> {
  const projects = getStoreProjects();
  const clients = getStoreClients();
  const client = clients.find((c) => c.id === input.clientId);

  const id = `prj_${Date.now()}`;
  const shareToken = generateShareToken(id);

  const newProject: Project = {
    id,
    clientId: input.clientId,
    clientName: client?.name || "Client",
    clientCompany: client?.company || "Company",
    name: input.name,
    scope: input.scope,
    status: "Awaiting Onboarding",
    shareToken,
    createdAt: new Date().toISOString(),
    deadline: input.deadline,
    budget: input.budget,
  };

  setStoreProjects([newProject, ...projects]);

  // Log activity
  const activities = getStoreActivity();
  setStoreActivity([
    {
      id: `act_${Date.now()}`,
      type: "project_created",
      title: "New Project Created",
      description: `${newProject.name} created for ${newProject.clientCompany || "client"}.`,
      timestamp: new Date().toISOString(),
      projectId: id,
      clientId: input.clientId,
    },
    ...activities,
  ]);

  return newProject;
}
