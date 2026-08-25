"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { LayoutGrid, Columns } from "lucide-react";
import { cn } from "@/lib/utils";

export type PricingViewMode = "showcase" | "comparison";

export interface PricingViewToggleProps {
  mode: PricingViewMode;
  onChange: (mode: PricingViewMode) => void;
}

export const PricingViewToggle: React.FC<PricingViewToggleProps> = ({ mode, onChange }) => {
  return (
    <div className="inline-flex items-center rounded-xl bg-slate-100 p-1.5 border border-slate-200 shadow-2xs select-none">
      <button
        type="button"
        onClick={() => onChange("showcase")}
        className={cn(
          "relative flex items-center gap-2 px-4 py-2 text-xs font-bold transition-all duration-150 rounded-lg cursor-pointer",
          mode === "showcase"
            ? "bg-white text-slate-950 shadow-xs"
            : "text-slate-600 hover:text-slate-950"
        )}
      >
        <LayoutGrid className="h-3.5 w-3.5" />
        <span>Dossier View</span>
      </button>

      <button
        type="button"
        onClick={() => onChange("comparison")}
        className={cn(
          "relative flex items-center gap-2 px-4 py-2 text-xs font-bold transition-all duration-150 rounded-lg cursor-pointer",
          mode === "comparison"
            ? "bg-white text-slate-950 shadow-xs"
            : "text-slate-600 hover:text-slate-950"
        )}
      >
        <Columns className="h-3.5 w-3.5" />
        <span>Comparison View</span>
      </button>
    </div>
  );
};
