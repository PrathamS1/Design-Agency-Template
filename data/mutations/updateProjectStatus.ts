import { Project, ProjectStatus } from "@/types/project";
import {
  getStoreProjects,
  setStoreProjects,
  getStoreActivity,
  setStoreActivity,
} from "@/data/store";

export async function updateProjectStatus(
  projectId: string,
  status: ProjectStatus
): Promise<Project | null> {
  const projects = getStoreProjects();
  const projectIndex = projects.findIndex((p) => p.id === projectId);

  if (projectIndex === -1) return null;

  const currentProject = projects[projectIndex];
  const updatedProject: Project = {
    ...currentProject,
    status,
  };

  projects[projectIndex] = updatedProject;
  setStoreProjects([...projects]);

  // Log activity
  const activities = getStoreActivity();
  setStoreActivity([
    {
      id: `act_${Date.now()}`,
      type: "status_changed",
      title: `Project Status: ${status}`,
      description: `${currentProject.name} updated to ${status}.`,
      timestamp: new Date().toISOString(),
      projectId,
      clientId: currentProject.clientId,
    },
    ...activities,
  ]);

  return updatedProject;
}
