"use client";

import * as React from "react";
import { Check, ShieldCheck, Mail, Sparkles, Clock } from "lucide-react";
import { siteConfig } from "@/content/site-config";
import { Card } from "@/components/ui/Card";
import { CardDotIndicator } from "@/components/ui/CardDotIndicator";

export interface OnboardingSidebarProps {
  projectName: string;
  clientCompany?: string;
  currentStep: number;
}

const STEPS = [
  { step: 1, title: "Company & Market Context", desc: "Organization identity & target audience" },
  { step: 2, title: "Sprint Goals & Assets", desc: "Objectives, Figma & asset links" },
  { step: 3, title: "Velocity & Signoff", desc: "Timeline, budget & kickoff alignment" },
];

export const OnboardingSidebar: React.FC<OnboardingSidebarProps> = ({
  projectName,
  clientCompany,
  currentStep,
}) => {
  return (
    <div className="space-y-6">
      {/* Project Identity Card */}
      <Card className="p-6 bg-white border-slate-200 shadow-2xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-100 border border-slate-200 text-[10px] font-bold text-slate-800 uppercase tracking-wider select-none">
            <Sparkles className="h-3 w-3 text-slate-900" />
            <span>Private Kickoff Portal</span>
          </div>
          <CardDotIndicator current={currentStep} total={3} />
        </div>

        <div>
          <h2 className="text-xl font-extrabold text-slate-950 tracking-tight">{projectName}</h2>
          {clientCompany && (
            <p className="text-xs font-serif italic text-slate-600 mt-0.5">{clientCompany}</p>
          )}
        </div>

        {/* Stepper Progress */}
        <div className="space-y-3 pt-4 border-t border-slate-100">
          {STEPS.map((s) => {
            const isDone = currentStep > s.step;
            const isCurrent = currentStep === s.step;

            return (
              <div
                key={s.step}
                className={`p-3 rounded-xl border transition-all ${
                  isCurrent
                    ? "bg-slate-950 text-white border-slate-950 shadow-xs"
                    : isDone
                    ? "bg-emerald-50/80 text-emerald-950 border-emerald-200"
                    : "bg-slate-50/60 text-slate-400 border-slate-200"
                }`}
              >
                <div className="flex items-center justify-between mb-0.5">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider">
                    Step 0{s.step}
                  </span>
                  {isDone ? (
                    <Check className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                  ) : isCurrent ? (
                    <Clock className="h-3.5 w-3.5 text-white shrink-0 animate-pulse" />
                  ) : null}
                </div>
                <div className={`text-xs font-bold ${isCurrent ? "text-white" : isDone ? "text-emerald-950" : "text-slate-700"}`}>
                  {s.title}
                </div>
                <p className={`text-[11px] font-normal mt-0.5 ${isCurrent ? "text-slate-300" : isDone ? "text-emerald-700" : "text-slate-400"}`}>
                  {s.desc}
                </p>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Studio Principal Contact Help */}
      <Card className="p-5 bg-slate-50/80 border-slate-200/80 space-y-3 text-xs">
        <div className="flex items-center gap-2 font-bold text-slate-900">
          <ShieldCheck className="h-4 w-4 text-slate-900" />
          <span>Vanguard Principal Support</span>
        </div>
        <p className="text-slate-500 font-normal leading-relaxed text-pretty">
          Need help preparing your assets? Reach out directly to your assigned design director:
        </p>
        <a
          href={`mailto:${siteConfig.email}`}
          className="inline-flex items-center gap-1.5 font-semibold text-slate-950 hover:underline pt-1"
        >
          <Mail className="h-3.5 w-3.5 text-slate-700" />
          <span>{siteConfig.email}</span>
        </a>
      </Card>
    </div>
  );
};
