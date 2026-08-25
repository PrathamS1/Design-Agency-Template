"use client";

import * as React from "react";

export const AbstractVentureIllustration: React.FC = () => {
  return (
    <div className="w-full h-full min-h-[300px] bg-slate-50/80 rounded-xl p-8 flex flex-col justify-between border border-slate-200/80 select-none relative overflow-hidden">
      {/* Top Quiet Label */}
      <div className="flex items-center justify-between text-xs font-mono text-slate-500">
        <span className="font-semibold tracking-wider text-slate-900">ECOSYSTEM STRUCTURE</span>
        <span>03 / 03</span>
      </div>

      {/* Central Clean Minimal Geometric Artwork */}
      <div className="my-auto py-6 flex items-center justify-center">
        <svg viewBox="0 0 240 180" className="w-full max-w-[220px] h-auto" fill="none">
          {/* Outer Boundary Frame */}
          <rect x="25" y="25" width="190" height="130" stroke="#e2e8f0" strokeWidth="1" />
          
          {/* Overlapping Proportional Circles */}
          <circle cx="100" cy="80" r="38" stroke="#64748b" strokeWidth="1.5" />
          <circle cx="140" cy="80" r="38" stroke="#0f172a" strokeWidth="1.5" />
          <circle cx="120" cy="110" r="38" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3 3" />

          {/* Focal Intersection Points */}
          <circle cx="120" cy="80" r="4" fill="#0f172a" />
          <circle cx="120" cy="110" r="3" fill="#64748b" />

          {/* Clean Vector Guides */}
          <line x1="25" y1="90" x2="215" y2="90" stroke="#cbd5e1" strokeWidth="0.75" />
          <line x1="120" y1="25" x2="120" y2="155" stroke="#cbd5e1" strokeWidth="0.75" />
        </svg>
      </div>

      {/* Bottom Quiet Caption */}
      <div className="flex items-center justify-between text-[11px] text-slate-500 font-medium">
        <span>Cross-Discipline Scale</span>
        <span className="font-serif italic text-slate-700">Full transformation</span>
      </div>
    </div>
  );
};
