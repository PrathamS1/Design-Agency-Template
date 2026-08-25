"use client";

import * as React from "react";
import { ShieldCheck, CheckCircle2, Zap } from "lucide-react";
import { BUDGET_RANGES, TIMELINE_OPTIONS } from "@/lib/constants";
import { Select } from "@/components/ui/Select";

export interface Step3Data {
  budgetConfirmation: string;
  timelinePreference: string;
  agreeToTerms: boolean;
}

export interface OnboardingStep3Props {
  data: Step3Data;
  onChange: (data: Step3Data) => void;
  errors?: Partial<Record<keyof Step3Data, string>>;
}

export const OnboardingStep3_Confirmation: React.FC<OnboardingStep3Props> = ({
  data,
  onChange,
}) => {
  const updateField = (field: keyof Step3Data, value: string | boolean) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="space-y-6">
      <div>
        <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block mb-1">
          Step 03 / Parameters & Alignment
        </span>
        <h3 className="text-xl font-extrabold text-slate-950 tracking-tight">Timeline & Final Alignment</h3>
        <p className="text-xs text-slate-500 font-normal mt-1 leading-relaxed text-pretty">
          Confirm your preferred sprint parameters to finalize your onboarding submission.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Select
          label="Budget Allocation Range"
          value={data.budgetConfirmation}
          onChange={(e) => updateField("budgetConfirmation", e.target.value)}
        >
          {BUDGET_RANGES.map((r) => (
            <option key={r} value={r} className="bg-white text-slate-900">
              {r}
            </option>
          ))}
        </Select>

        <Select
          label="Target Sprint Velocity / Timeline"
          value={data.timelinePreference}
          onChange={(e) => updateField("timelinePreference", e.target.value)}
        >
          {TIMELINE_OPTIONS.map((t) => (
            <option key={t} value={t} className="bg-white text-slate-900">
              {t}
            </option>
          ))}
        </Select>
      </div>

      {/* Deliverable Commitments */}
      <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/90 space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-950">
          <Zap className="h-4 w-4 text-slate-900" />
          <span>Vanguard Studio Commitments for this Engagement</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
            <span>Dedicated Senior Principal Lead</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
            <span>48-Hour Async Feedback Cycles</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
            <span>Production Next.js / Tailwind Handoff</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
            <span>100% Full IP & Source Ownership</span>
          </div>
        </div>
      </div>

      <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200/80 flex items-start gap-3">
        <ShieldCheck className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" />
        <div className="text-xs text-emerald-950 space-y-0.5">
          <span className="font-bold block">Automatic Status Tracker Activation</span>
          <p className="text-emerald-800 text-[11px] leading-relaxed font-normal text-pretty">
            Upon submission, this link will immediately convert into your live sprint milestone tracker where you can review ongoing progress and Figma drops.
          </p>
        </div>
      </div>
    </div>
  );
};
