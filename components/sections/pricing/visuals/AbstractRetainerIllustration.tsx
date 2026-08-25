"use client";

import * as React from "react";

export const AbstractRetainerIllustration: React.FC = () => {
  return (
    <div className="w-full h-full min-h-[300px] bg-slate-50/80 rounded-xl p-8 flex flex-col justify-between border border-slate-200/80 select-none relative overflow-hidden">
      {/* Top Quiet Label */}
      <div className="flex items-center justify-between text-xs font-mono text-slate-500">
        <span className="font-semibold tracking-wider text-slate-900">CONTINUOUS CADENCE</span>
        <span>02 / 03</span>
      </div>

      {/* Central Clean Minimal Geometric Artwork */}
      <div className="my-auto py-6 flex items-center justify-center">
        <svg viewBox="0 0 240 180" className="w-full max-w-[220px] h-auto" fill="none">
          {/* Proportional Grid Arcs */}
          <ellipse cx="120" cy="90" rx="80" ry="40" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="40" y1="90" x2="200" y2="90" stroke="#94a3b8" strokeWidth="1" />

          {/* Minimal Kinetic Ribbon Curve */}
          <path
            d="M40 115 C 80 45, 160 135, 200 65"
            stroke="#0f172a"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M40 65 C 80 135, 160 45, 200 115"
            stroke="#64748b"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray="4 4"
          />

          {/* Precision Nodes */}
          <circle cx="120" cy="90" r="5" fill="#0f172a" />
          <circle cx="200" cy="65" r="3.5" fill="#0f172a" />
          <circle cx="40" cy="115" r="3.5" fill="#0f172a" />
        </svg>
      </div>

      {/* Bottom Quiet Caption */}
      <div className="flex items-center justify-between text-[11px] text-slate-500 font-medium">
        <span>Principal Integration</span>
        <span className="font-serif italic text-slate-700">Dedicated capacity</span>
      </div>
    </div>
  );
};
