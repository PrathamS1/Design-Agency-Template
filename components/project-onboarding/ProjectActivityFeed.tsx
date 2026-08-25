"use client";

import * as React from "react";
import { Activity, CheckCircle2, GitCommit, FileCode, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/Card";

export interface ActivityItem {
  time: string;
  title: string;
  desc: string;
  author: string;
  icon: any;
}

export const ProjectActivityFeed: React.FC = () => {
  const activities: ActivityItem[] = [
    {
      time: "2 hours ago",
      title: "Design Tokens Exported to JSON",
      desc: "Typography scales, semantic colors, and spacing tokens synced for Next.js handoff.",
      author: "Alex Morgan (Design Director)",
      icon: FileCode,
    },
    {
      time: "Yesterday at 4:30 PM",
      title: "Sprint 01 Figma Wireflows Approved",
      desc: "Information architecture and primary navigation models confirmed.",
      author: "Elena Rostova (Principal UX)",
      icon: CheckCircle2,
    },
    {
      time: "3 days ago",
      title: "Client Onboarding Specifications Locked",
      desc: "Sprint deliverables, milestone cadence, and IP agreements finalized.",
      author: "Studio System",
      icon: Sparkles,
    },
  ];

  return (
    <Card className="p-6 sm:p-8 bg-white border-slate-200 shadow-2xs space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <Activity className="h-4 w-4 text-slate-900" />
          <h3 className="text-sm font-bold text-slate-950 uppercase tracking-wide">
            Live Sprint Activity Stream
          </h3>
        </div>
        <span className="text-[10px] font-mono text-slate-400 font-bold uppercase">ASYNC LOG</span>
      </div>

      <div className="space-y-4">
        {activities.map((act, idx) => {
          const Icon = act.icon;
          return (
            <div key={idx} className="flex items-start gap-3.5 pb-4 border-b border-slate-100 last:border-0 last:pb-0">
              <div className="h-7 w-7 rounded-lg bg-slate-100 border border-slate-200 text-slate-800 flex items-center justify-center shrink-0 mt-0.5">
                <Icon className="h-3.5 w-3.5" />
              </div>
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-slate-950">{act.title}</span>
                  <span className="text-[10px] font-mono text-slate-400">{act.time}</span>
                </div>
                <p className="text-xs text-slate-600 font-normal leading-relaxed text-pretty">
                  {act.desc}
                </p>
                <span className="text-[10px] text-slate-400 font-medium block">
                  Lead: {act.author}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
};
