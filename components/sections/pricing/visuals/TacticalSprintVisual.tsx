"use client";

import * as React from "react";
import { Layers, CheckCircle2, Sparkles } from "lucide-react";

export const TacticalSprintVisual: React.FC = () => {
  return (
    <div className="w-full h-full bg-slate-950 rounded-xl p-6 text-white border border-slate-800 flex flex-col justify-between select-none relative overflow-hidden shadow-inner">
      <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 blur-3xl rounded-full pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800/80 pb-3 z-10">
        <div className="flex items-center gap-2">
          <Layers className="h-4 w-4 text-indigo-400" />
          <span className="text-xs font-mono font-bold text-slate-300">FIGMA_TOKEN_MATRIX.TSX</span>
        </div>
        <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
          AUTOLAYOUT v5.2
        </span>
      </div>

      {/* Visual Specimen Area */}
      <div className="space-y-4 py-4 z-10">
        {/* Token Color Ramp */}
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block mb-1.5">
            Color Primitives & Semantic Tokens
          </span>
          <div className="grid grid-cols-5 gap-2">
            <div className="h-7 rounded bg-slate-900 border border-slate-800 flex items-center justify-center text-[9px] font-mono text-slate-400">
              #0B0F17
            </div>
            <div className="h-7 rounded bg-indigo-600 flex items-center justify-center text-[9px] font-mono text-white">
              #6366F1
            </div>
            <div className="h-7 rounded bg-emerald-500 flex items-center justify-center text-[9px] font-mono text-slate-950 font-bold">
              #10B981
            </div>
            <div className="h-7 rounded bg-amber-400 flex items-center justify-center text-[9px] font-mono text-slate-950 font-bold">
              #FBBF24
            </div>
            <div className="h-7 rounded bg-slate-100 flex items-center justify-center text-[9px] font-mono text-slate-900 font-bold">
              #F8FAFC
            </div>
          </div>
        </div>

        {/* Component State Mockup */}
        <div className="p-3.5 rounded-lg bg-slate-900/90 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-semibold text-slate-300">Action.PrimaryButton</span>
            <span className="text-[10px] font-mono text-indigo-400">Tokens Linked</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="px-3 py-1.5 rounded-md bg-white text-slate-950 text-xs font-bold shadow-xs">
              Default State
            </div>
            <div className="px-3 py-1.5 rounded-md bg-slate-800 text-white text-xs font-bold border border-slate-700">
              Hover State
            </div>
            <div className="flex items-center gap-1 text-[11px] text-emerald-400 font-medium ml-auto">
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>Tailwind Synced</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Spec */}
      <div className="flex items-center justify-between pt-3 border-t border-slate-800/80 text-[10px] font-mono text-slate-400 z-10">
        <span>TYPOGRAPHY: Rethink Sans + Newsreader</span>
        <span className="text-slate-300 font-semibold">100% SPEC ACCURACY</span>
      </div>
    </div>
  );
};
