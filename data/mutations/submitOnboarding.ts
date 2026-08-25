import { OnboardingSubmission, Project } from "@/types/project";
import {
  getStoreProjects,
  setStoreProjects,
  getStoreActivity,
  setStoreActivity,
} from "@/data/store";

export interface SubmitOnboardingInput {
  token: string;
  submission: Omit<OnboardingSubmission, "projectId" | "submittedAt">;
}

export async function submitOnboarding(input: SubmitOnboardingInput): Promise<Project | null> {
  const projects = getStoreProjects();
  const projectIndex = projects.findIndex((p) => p.shareToken === input.token);

  if (projectIndex === -1) return null;

  const project = projects[projectIndex];
  const fullSubmission: OnboardingSubmission = {
    ...input.submission,
    projectId: project.id,
    submittedAt: new Date().toISOString(),
  };

  const updatedProject: Project = {
    ...project,
    status: "Onboarded",
    onboardingSubmission: fullSubmission,
  };

  projects[projectIndex] = updatedProject;
  setStoreProjects([...projects]);

  // Log activity
  const activities = getStoreActivity();
  setStoreActivity([
    {
      id: `act_${Date.now()}`,
      type: "onboarding_submitted",
      title: "Onboarding Questionnaire Submitted",
      description: `${input.submission.businessInfo.companyName} completed project onboarding for ${project.name}.`,
      timestamp: new Date().toISOString(),
      projectId: project.id,
      clientId: project.clientId,
    },
    ...activities,
  ]);

  return updatedProject;
}
