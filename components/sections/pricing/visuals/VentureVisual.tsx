"use client";

import * as React from "react";
import { Globe, Smartphone, Compass, Sparkles } from "lucide-react";

export const VentureVisual: React.FC = () => {
  return (
    <div className="w-full h-full bg-slate-950 rounded-xl p-6 text-white border border-slate-800 flex flex-col justify-between select-none relative overflow-hidden shadow-inner">
      <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 blur-3xl rounded-full pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800/80 pb-3 z-10">
        <div className="flex items-center gap-2">
          <Compass className="h-4 w-4 text-purple-400" />
          <span className="text-xs font-mono font-bold text-slate-300">ECOSYSTEM_ARCHITECTURE.MAP</span>
        </div>
        <span className="text-[10px] font-mono text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20">
          FULL VENTURE SUITE
        </span>
      </div>

      {/* Visual Specimen Area */}
      <div className="grid grid-cols-2 gap-3 py-3 z-10">
        {/* Web Application Node */}
        <div className="p-3 rounded-lg bg-slate-900/90 border border-slate-800 space-y-2">
          <div className="flex items-center gap-1.5 text-slate-300">
            <Globe className="h-3.5 w-3.5 text-indigo-400" />
            <span className="text-xs font-bold">Web Platform</span>
          </div>
          <div className="space-y-1">
            <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-indigo-500 w-4/5 rounded-full" />
            </div>
            <span className="text-[10px] text-slate-400 font-mono">Next.js 16 + Tokens</span>
          </div>
        </div>

        {/* Mobile iOS Node */}
        <div className="p-3 rounded-lg bg-slate-900/90 border border-slate-800 space-y-2">
          <div className="flex items-center gap-1.5 text-slate-300">
            <Smartphone className="h-3.5 w-3.5 text-purple-400" />
            <span className="text-xs font-bold">iOS / Mobile UX</span>
          </div>
          <div className="space-y-1">
            <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-purple-500 w-3/4 rounded-full" />
            </div>
            <span className="text-[10px] text-slate-400 font-mono">React Native / Figma</span>
          </div>
        </div>

        {/* Brand System Node */}
        <div className="col-span-2 p-3 rounded-lg bg-slate-900/60 border border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
            <span className="text-xs font-semibold text-slate-200">Category-Defining Brand Identity</span>
          </div>
          <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
            Vector + Motion Guidelines
          </span>
        </div>
      </div>

      {/* Footer Spec */}
      <div className="flex items-center justify-between pt-3 border-t border-slate-800/80 text-[10px] font-mono text-slate-400 z-10">
        <span>STRATEGY: Principal Roadmapping</span>
        <span className="text-slate-300 font-semibold">ENTERPRISE SCALE</span>
      </div>
    </div>
  );
};
