"use client";

import * as React from "react";
import Link from "next/link";
import { AlertCircle, ArrowLeft } from "lucide-react";
import { Project } from "@/types/project";
import { getProjectByToken } from "@/data/queries/getProjectByToken";
import { submitOnboarding } from "@/data/mutations/submitOnboarding";
import { ROUTES } from "@/lib/constants";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { OnboardingStepper } from "./OnboardingStepper";
import { ProjectStatusTracker } from "./ProjectStatusTracker";

export interface ClientOnboardViewProps {
  initialProject: Project | null;
  token: string;
}

export const ClientOnboardView: React.FC<ClientOnboardViewProps> = ({
  initialProject,
  token,
}) => {
  const [project, setProject] = React.useState<Project | null>(initialProject);
  const [isLoading, setIsLoading] = React.useState(!initialProject);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  React.useEffect(() => {
    if (!project) {
      getProjectByToken(token).then((found) => {
        setProject(found || null);
        setIsLoading(false);
      });
    }
  }, [token, project]);

  const handleSubmitOnboarding = async (submissionData: any) => {
    setIsSubmitting(true);
    const updated = await submitOnboarding({
      token,
      submission: submissionData,
    });
    if (updated) {
      setProject(updated);
    }
    setIsSubmitting(false);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[360px]">
        <div className="flex flex-col items-center gap-3 text-slate-500">
          <div className="h-8 w-8 rounded-full border-2 border-slate-900 border-t-transparent animate-spin" />
          <span className="text-xs font-medium">Resolving sprint workspace...</span>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <Card className="p-8 sm:p-12 text-center max-w-lg mx-auto border-slate-200 bg-white">
        <div className="h-12 w-12 rounded-2xl bg-amber-50 text-amber-600 border border-amber-200 flex items-center justify-center mx-auto mb-4">
          <AlertCircle className="h-6 w-6" />
        </div>
        <h2 className="text-xl font-bold text-slate-950 mb-2">Project Link Not Found</h2>
        <p className="text-xs text-slate-600 mb-6 leading-relaxed font-normal text-pretty">
          This shareable onboarding link may have expired or been regenerated. Please verify your token or contact your studio director.
        </p>
        <Link href={ROUTES.HOME}>
          <Button variant="outline" size="sm" className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            <span>Return to Studio Home</span>
          </Button>
        </Link>
      </Card>
    );
  }

  if (project.status === "Awaiting Onboarding") {
    return (
      <OnboardingStepper
        projectName={project.name}
        clientCompany={project.clientCompany}
        onSubmit={handleSubmitOnboarding}
        isLoading={isSubmitting}
      />
    );
  }

  return <ProjectStatusTracker project={project} />;
};
