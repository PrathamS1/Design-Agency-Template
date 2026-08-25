/**
 * Project and Onboarding data model types.
 */

export type ProjectStatus =
  | "Awaiting Onboarding"
  | "Onboarded"
  | "In Progress"
  | "Review"
  | "Completed";

export interface OnboardingSubmission {
  projectId: string;
  businessInfo: {
    companyName: string;
    website?: string;
    industry: string;
    targetAudience: string;
  };
  goals: {
    primaryObjective: string;
    competitors?: string;
    keyDeliverables: string[];
  };
  brandAssetsLinks: {
    figmaOrDriveUrl?: string;
    brandGuidelinesUrl?: string;
    additionalNotes?: string;
  };
  budgetConfirmation: string;
  timelinePreference: string;
  submittedAt: string;
}

export interface Project {
  id: string;
  clientId: string;
  clientName?: string;
  clientCompany?: string;
  name: string;
  scope: string;
  status: ProjectStatus;
  shareToken: string;
  createdAt: string;
  deadline: string;
  budget?: number;
  onboardingSubmission?: OnboardingSubmission;
}
