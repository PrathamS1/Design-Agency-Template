"use client";

import * as React from "react";
import { Sparkles, Mail, ShieldCheck, ArrowUpRight } from "lucide-react";
import { Project } from "@/types/project";
import { siteConfig } from "@/content/site-config";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { ProjectMilestoneRoadmap } from "./ProjectMilestoneRoadmap";
import { ProjectDeliverablesVault } from "./ProjectDeliverablesVault";
import { ProjectActivityFeed } from "./ProjectActivityFeed";

export interface ProjectStatusTrackerProps {
  project: Project;
}

export const ProjectStatusTracker: React.FC<ProjectStatusTrackerProps> = ({ project }) => {
  return (
    <div className="space-y-10 w-full">
      {/* Executive Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-slate-200">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 shadow-2xs select-none">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Sprint Status: {project.status}</span>
            </span>
            <Badge variant="neutral" size="sm">
              Token ID: {project.shareToken.slice(0, 8)}...
            </Badge>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight text-balance">
            {project.name}
          </h1>
          <p className="text-xs text-slate-500 font-medium">
            Dedicated Client Account: <strong className="text-slate-900">{project.clientCompany || project.clientName}</strong>
          </p>
        </div>

        {/* Principal Lead Card on Right */}
        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs flex items-center gap-4 shrink-0">
          <div className="h-11 w-11 rounded-xl bg-slate-950 text-white flex items-center justify-center font-bold text-sm font-mono shrink-0">
            AM
          </div>
          <div className="space-y-0.5 text-left">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
              Assigned Principal Lead
            </span>
            <span className="text-xs font-bold text-slate-950 block">Alex Morgan</span>
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-1 text-[11px] text-slate-600 hover:text-slate-950 font-medium hover:underline"
            >
              <span>{siteConfig.email}</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Roadmap & Vault */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Milestones & Activity Feed (Col 1-7) */}
        <div className="lg:col-span-7 space-y-8">
          <ProjectMilestoneRoadmap project={project} />
          <ProjectActivityFeed />
        </div>

        {/* Right Column: Shared Deliverables Vault & Scope (Col 8-12) */}
        <div className="lg:col-span-5 space-y-8 sticky top-24">
          <ProjectDeliverablesVault projectName={project.name} />

          {/* Scope Card */}
          <Card className="p-6 bg-white border-slate-200 shadow-2xs space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Sprint Scope & Technical Deliverables
            </h4>
            <p className="text-xs text-slate-700 leading-relaxed font-normal text-pretty">
              {project.scope}
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
};
