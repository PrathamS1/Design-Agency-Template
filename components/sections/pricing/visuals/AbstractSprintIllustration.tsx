"use client";

import * as React from "react";

export const AbstractSprintIllustration: React.FC = () => {
  return (
    <div className="w-full h-full min-h-[300px] bg-slate-50/80 rounded-xl p-8 flex flex-col justify-between border border-slate-200/80 select-none relative overflow-hidden">
      {/* Top Quiet Label */}
      <div className="flex items-center justify-between text-xs font-mono text-slate-500">
        <span className="font-semibold tracking-wider text-slate-900">ARCHITECTURAL SYSTEM</span>
        <span>01 / 03</span>
      </div>

      {/* Central Clean Minimal Geometric Art */}
      <div className="my-auto py-6 flex items-center justify-center">
        <svg viewBox="0 0 240 180" className="w-full max-w-[220px] h-auto" fill="none">
          {/* Subtle Grid Frame */}
          <rect x="20" y="20" width="200" height="140" stroke="#e2e8f0" strokeWidth="1" />
          <line x1="20" y1="90" x2="220" y2="90" stroke="#f1f5f9" strokeWidth="1" />
          <line x1="120" y1="20" x2="120" y2="160" stroke="#f1f5f9" strokeWidth="1" />

          {/* Minimal Bauhaus / Swiss Geometric Composition */}
          <circle cx="120" cy="90" r="45" stroke="#94a3b8" strokeWidth="1" strokeDasharray="2 2" />
          <rect x="80" y="55" width="70" height="70" fill="#ffffff" stroke="#0f172a" strokeWidth="1.5" />
          <circle cx="150" cy="65" r="22" fill="#0f172a" />
          <line x1="45" y1="125" x2="195" y2="125" stroke="#0f172a" strokeWidth="1.5" />
          <rect x="55" y="105" width="40" height="40" stroke="#64748b" strokeWidth="1" />
        </svg>
      </div>

      {/* Bottom Quiet Caption */}
      <div className="flex items-center justify-between text-[11px] text-slate-500 font-medium">
        <span>Modular Components</span>
        <span className="font-serif italic text-slate-700">Fixed sprint scope</span>
      </div>
    </div>
  );
};
