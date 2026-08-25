import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, DollarSign, CheckCircle2, ExternalLink } from "lucide-react";
import { getProjectById } from "@/data/queries/getProjectById";
import { formatDate, formatCurrency } from "@/lib/formatters";
import { ROUTES } from "@/lib/constants";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { ShareableLinkCard } from "@/components/project-onboarding/ShareableLinkCard";
import { ProjectStatusUpdater } from "@/components/project-onboarding/ProjectStatusUpdater";

interface ProjectPageProps {
  params: Promise<{ projectId: string }>;
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { projectId } = await params;
  const project = await getProjectById(projectId);

  if (!project) {
    notFound();
  }

  const submission = project.onboardingSubmission;

  return (
    <div className="space-y-8 max-w-full">
      {/* Header */}
      <div className="space-y-4 pb-6 border-b border-slate-200">
        <Link
          href={ROUTES.CLIENTS}
          className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-900 transition-colors font-semibold"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to directory</span>
        </Link>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight text-balance">
              {project.name}
            </h1>
            <p className="text-sm font-semibold text-slate-600 mt-1">
              Client: {project.clientCompany} ({project.clientName})
            </p>
          </div>

          <ProjectStatusUpdater project={project} />
        </div>
      </div>

      {/* Project Specs */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="p-5 border-slate-200 bg-white">
          <span className="text-xs text-slate-500 font-semibold block mb-1">Target Deadline</span>
          <div className="flex items-center gap-2 text-base font-bold text-slate-950">
            <Calendar className="h-4 w-4 text-slate-700" />
            <span className="tabular-nums">{formatDate(project.deadline)}</span>
          </div>
        </Card>

        <Card className="p-5 border-slate-200 bg-white">
          <span className="text-xs text-slate-500 font-semibold block mb-1">Project Budget</span>
          <div className="flex items-center gap-2 text-base font-bold text-slate-950">
            <DollarSign className="h-4 w-4 text-emerald-600" />
            <span className="tabular-nums">{project.budget ? formatCurrency(project.budget) : "Fixed Scope"}</span>
          </div>
        </Card>

        <Card className="p-5 border-slate-200 bg-white">
          <span className="text-xs text-slate-500 font-semibold block mb-1">Created Date</span>
          <span className="text-base font-bold text-slate-950 tabular-nums">{formatDate(project.createdAt)}</span>
        </Card>
      </div>

      {/* Shareable Link Box */}
      <ShareableLinkCard
        shareToken={project.shareToken}
        projectName={project.name}
        clientCompany={project.clientCompany}
      />

      {/* Onboarding Questionnaire Response */}
      {submission ? (
        <Card className="border-slate-200 bg-white">
          <CardHeader className="flex flex-row items-center justify-between pb-4 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-emerald-600" />
              <CardTitle className="text-base font-bold text-slate-950">
                Client Onboarding Submission
              </CardTitle>
            </div>
            <span className="text-xs text-slate-500 font-medium tabular-nums">
              Submitted on {formatDate(submission.submittedAt)}
            </span>
          </CardHeader>

          <CardContent className="p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  Industry & Market
                </span>
                <p className="text-sm font-semibold text-slate-800">{submission.businessInfo.industry}</p>
              </div>

              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  Target Audience
                </span>
                <p className="text-sm font-semibold text-slate-800">{submission.businessInfo.targetAudience}</p>
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">
                Primary Product Goals
              </span>
              <p className="text-sm text-slate-700 leading-relaxed font-normal text-pretty">{submission.goals.primaryObjective}</p>
            </div>

            {submission.brandAssetsLinks.figmaOrDriveUrl && (
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  Assets & References
                </span>
                <a
                  href={submission.brandAssetsLinks.figmaOrDriveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-slate-900 font-semibold hover:underline inline-flex items-center gap-1"
                >
                  <span>{submission.brandAssetsLinks.figmaOrDriveUrl}</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            )}
          </CardContent>
        </Card>
      ) : (
        <Card className="p-6 border-dashed border-slate-300 bg-slate-50/50 text-center">
          <p className="text-xs text-slate-500 font-medium">
            Awaiting client to submit their onboarding questionnaire via the shareable link.
          </p>
        </Card>
      )}
    </div>
  );
}
