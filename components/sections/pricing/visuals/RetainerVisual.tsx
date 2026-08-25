"use client";

import * as React from "react";
import { GitPullRequest, MessageSquare, Video, CheckCircle2, Sparkles } from "lucide-react";

export const RetainerVisual: React.FC = () => {
  return (
    <div className="w-full h-full bg-slate-950 rounded-xl p-6 text-white border border-slate-800 flex flex-col justify-between select-none relative overflow-hidden shadow-inner">
      <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 blur-3xl rounded-full pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800/80 pb-3 z-10">
        <div className="flex items-center gap-2">
          <GitPullRequest className="h-4 w-4 text-emerald-400" />
          <span className="text-xs font-mono font-bold text-slate-300">GITHUB // NEXT.JS REPO PR</span>
        </div>
        <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
          ✓ 18 COMPONENTS PASSING
        </span>
      </div>

      {/* Visual Specimen Area */}
      <div className="space-y-3 py-4 z-10">
        {/* GitHub PR card */}
        <div className="p-3.5 rounded-lg bg-slate-900/90 border border-slate-800 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-white">PR #42: Feat / Onboarding Sprint & Checkout Flow</span>
            <span className="text-[10px] font-mono text-slate-400">Merged 2h ago</span>
          </div>
          <p className="text-[11px] text-slate-400">
            Production Next.js 16 components with TypeScript types & Tailwind CSS v4 tokens.
          </p>
        </div>

        {/* Async Channel Feedback Pill */}
        <div className="p-3 rounded-lg bg-slate-900/60 border border-slate-800/80 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="h-7 w-7 rounded-md bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
              <Video className="h-3.5 w-3.5" />
            </div>
            <div className="text-[11px]">
              <span className="font-semibold text-slate-200 block">Loom Walkthrough Drop</span>
              <span className="text-slate-400 text-[10px]">Principal review & interactive prototype</span>
            </div>
          </div>
          <span className="text-[10px] font-mono text-indigo-300 bg-indigo-500/10 px-2 py-0.5 rounded">
            48h Turnaround
          </span>
        </div>
      </div>

      {/* Footer Spec */}
      <div className="flex items-center justify-between pt-3 border-t border-slate-800/80 text-[10px] font-mono text-slate-400 z-10">
        <span>COLLABORATION: Dedicated Slack + Loom</span>
        <span className="text-emerald-400 font-semibold flex items-center gap-1">
          <CheckCircle2 className="h-3 w-3" />
          <span>ZERO MANAGEMENT OVERHEAD</span>
        </span>
      </div>
    </div>
  );
};
