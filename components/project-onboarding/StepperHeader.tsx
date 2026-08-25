import * as React from "react";
import { Check } from "lucide-react";

export interface StepperHeaderProps {
  projectName: string;
  currentStep: number;
}

const STEPS = ["1. Company Info", "2. Project Goals", "3. Alignment"];

export const StepperHeader: React.FC<StepperHeaderProps> = ({ projectName, currentStep }) => {
  return (
    <div className="mb-8 pb-6 border-b border-slate-100">
      <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">
        Project Kickoff Onboarding
      </span>
      <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 mb-6 tracking-tight text-balance">{projectName}</h2>

      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {STEPS.map((label, idx) => {
          const stepNum = idx + 1;
          const isDone = currentStep > stepNum;
          const isCurrent = currentStep === stepNum;
          return (
            <div
              key={label}
              className={`py-2.5 px-3 rounded-xl border text-xs font-semibold flex items-center justify-between transition-colors ${
                isCurrent
                  ? "bg-slate-950 text-white border-slate-950 shadow-xs"
                  : isDone
                  ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                  : "bg-slate-50 text-slate-400 border-slate-200"
              }`}
            >
              <span className="truncate">{label}</span>
              {isDone && <Check className="h-3.5 w-3.5 text-emerald-600 shrink-0" />}
            </div>
          );
        })}
      </div>
    </div>
  );
};
