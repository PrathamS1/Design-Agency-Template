"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Layers, Sparkles, Globe, Code2, ShieldCheck, ArrowRight, Zap, CheckCircle2 } from "lucide-react";
import { Card } from "@/components/ui/Card";

export const HeroHubDiagram: React.FC = () => {
  return (
    <div className="relative max-w-5xl mx-auto mb-16 p-6 sm:p-10 rounded-3xl bg-slate-50/80 border border-slate-200/90 shadow-2xs overflow-hidden">
      {/* Background dot grid pattern */}
      <div className="absolute inset-0 bg-dot-grid-dense opacity-30 pointer-events-none" />

      {/* Main Grid: Left Nodes - Center Core - Right Nodes */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6 items-center py-2">
        {/* Left Column: Capability Nodes */}
        <div className="flex flex-col gap-4">
          <Card className="p-4.5 bg-white border-slate-200" indicatorIndex={1} indicatorTotal={4} hoverEffect>
            <div className="flex items-center gap-3 mb-1.5">
              <div className="h-8 w-8 rounded-lg bg-indigo-50 text-indigo-600 border border-indigo-100 flex items-center justify-center shrink-0">
                <Layers className="h-4 w-4" />
              </div>
              <span className="text-xs font-bold text-slate-950">Design Systems</span>
            </div>
            <p className="text-[11px] text-slate-500 leading-relaxed font-normal pl-11">
              Token-based component libraries with automated synchronization to code.
            </p>
          </Card>

          <Card className="p-4.5 bg-white border-slate-200" indicatorIndex={2} indicatorTotal={4} hoverEffect>
            <div className="flex items-center gap-3 mb-1.5">
              <div className="h-8 w-8 rounded-lg bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center shrink-0">
                <Sparkles className="h-4 w-4" />
              </div>
              <span className="text-xs font-bold text-slate-950">Brand Architecture</span>
            </div>
            <p className="text-[11px] text-slate-500 leading-relaxed font-normal pl-11">
              Category-defining visual identities, bespoke typography, and motion guidelines.
            </p>
          </Card>
        </div>

        {/* Center: Vanguard Studio Centerpiece */}
        <div className="flex flex-col items-center justify-center text-center my-4 md:my-0">
          <div className="h-28 w-28 sm:h-32 sm:w-32 rounded-2xl bg-slate-950 text-white flex flex-col items-center justify-center p-4 shadow-lg border-4 border-white relative z-10">
            <span className="text-xs font-extrabold tracking-tight text-white uppercase">Vanguard</span>
            <span className="text-[10px] text-slate-400 font-serif italic mt-0.5">Studio Collective</span>
          </div>

          <div className="mt-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-[11px] font-semibold text-slate-800 shadow-2xs select-none">
            <span>Sprint-Driven Architecture</span>
          </div>
        </div>

        {/* Right Column: Experience Nodes */}
        <div className="flex flex-col gap-4">
          <Card className="p-4.5 bg-white border-slate-200" indicatorIndex={3} indicatorTotal={4} hoverEffect>
            <div className="flex items-center gap-3 mb-1.5">
              <div className="h-8 w-8 rounded-lg bg-purple-50 text-purple-600 border border-purple-100 flex items-center justify-center shrink-0">
                <Globe className="h-4 w-4" />
              </div>
              <span className="text-xs font-bold text-slate-950">Product UX / UI</span>
            </div>
            <p className="text-[11px] text-slate-500 leading-relaxed font-normal pl-11">
              High-converting software workflows engineered for deep retention.
            </p>
          </Card>

          <Card className="p-4.5 bg-white border-slate-200" indicatorIndex={4} indicatorTotal={4} hoverEffect>
            <div className="flex items-center gap-3 mb-1.5">
              <div className="h-8 w-8 rounded-lg bg-amber-50 text-amber-600 border border-amber-100 flex items-center justify-center shrink-0">
                <Code2 className="h-4 w-4" />
              </div>
              <span className="text-xs font-bold text-slate-950">Frontend Handoff</span>
            </div>
            <p className="text-[11px] text-slate-500 leading-relaxed font-normal pl-11">
              Production-grade Next.js / Tailwind code ready for engineering integration.
            </p>
          </Card>
        </div>
      </div>

      {/* Bottom Quiet Badges */}
      <div className="relative z-10 mt-6 pt-5 border-t border-slate-200/80 flex flex-wrap items-center justify-center gap-2.5">
        {[
          "48-Hour Async Sprints",
          "Senior Principal Execution",
          "100% IP Source Transfer",
          "Production Next.js Handoff",
        ].map((label, idx) => (
          <div
            key={idx}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white border border-slate-200/90 text-[11px] font-semibold text-slate-700 shadow-2xs"
          >
            <CheckCircle2 className="h-3 w-3 text-slate-900" />
            <span>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
