"use client";

import * as React from "react";
import { CheckCircle2, Clock, Calendar, ShieldCheck, Zap } from "lucide-react";
import { Project, ProjectStatus } from "@/types/project";
import { formatDate } from "@/lib/formatters";
import { Card } from "@/components/ui/Card";

export interface ProjectMilestoneRoadmapProps {
  project: Project;
}

const PHASES = [
  {
    phase: "01",
    name: "Architectural Foundations & Tokens",
    deliverables: "Design tokens JSON, typography scales, wireflows",
    duration: "Week 01",
  },
  {
    phase: "02",
    name: "High-Fidelity Component Systems",
    deliverables: "Core screen states, interactive prototype, responsive layouts",
    duration: "Week 02",
  },
  {
    phase: "03",
    name: "Engineering Handoff & Next.js PRs",
    deliverables: "Production TSX components, QA review, 100% IP transfer",
    duration: "Week 03",
  },
];

export const ProjectMilestoneRoadmap: React.FC<ProjectMilestoneRoadmapProps> = ({ project }) => {
  return (
    <Card className="p-6 sm:p-8 bg-white border-slate-200 shadow-2xs space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-100">
        <div>
          <h3 className="text-sm font-bold text-slate-950 uppercase tracking-wide">
            Sprint Phasing & Milestone Cadence
          </h3>
          <p className="text-xs text-slate-500 font-normal mt-0.5">
            Phased sprint breakdown with active delivery verification.
          </p>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-slate-700 bg-slate-100 px-3 py-1 rounded-full border border-slate-200 self-start sm:self-auto font-mono">
          <Clock className="h-3.5 w-3.5 text-slate-500" />
          <span>Status: {project.status}</span>
        </div>
      </div>

      <div className="space-y-4">
        {PHASES.map((p, idx) => {
          const isCurrent = idx === 0 && project.status === "In Progress";
          const isDone = project.status === "Completed" || (project.status === "Review" && idx < 2);

          return (
            <div
              key={p.phase}
              className={`p-5 rounded-2xl border transition-all ${
                isCurrent
                  ? "bg-slate-950 text-white border-slate-950 shadow-md"
                  : isDone
                  ? "bg-emerald-50/70 text-emerald-950 border-emerald-200"
                  : "bg-slate-50/70 text-slate-800 border-slate-200"
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-3">
                  <span className={`font-mono text-xs font-bold ${isCurrent ? "text-slate-400" : isDone ? "text-emerald-700" : "text-slate-400"}`}>
                    PHASE {p.phase}
                  </span>
                  <span className="text-sm font-extrabold">{p.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-medium ${isCurrent ? "text-slate-400" : "text-slate-500"}`}>{p.duration}</span>
                  {isDone ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  ) : isCurrent ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Active Sprint
                    </span>
                  ) : null}
                </div>
              </div>
              <p className={`text-xs ${isCurrent ? "text-slate-300" : isDone ? "text-emerald-800" : "text-slate-500"} leading-relaxed font-normal`}>
                <strong className={isCurrent ? "text-white" : "text-slate-900"}>Scope: </strong>
                {p.deliverables}
              </p>
            </div>
          );
        })}
      </div>

      <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-slate-900" />
          <span>Sprint Target Deadline: <strong className="text-slate-950 font-bold tabular-nums">{formatDate(project.deadline)}</strong></span>
        </div>
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-emerald-600" />
          <span className="font-medium">Active Sprint SLA: 99.4% On-time delivery guarantee</span>
        </div>
      </div>
    </Card>
  );
};
