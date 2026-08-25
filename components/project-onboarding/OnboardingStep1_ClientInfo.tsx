"use client";

import * as React from "react";
import { Input } from "@/components/ui/Input";

export interface Step1Data {
  companyName: string;
  website: string;
  industry: string;
  targetAudience: string;
}

export interface OnboardingStep1Props {
  data: Step1Data;
  onChange: (data: Step1Data) => void;
  errors?: Partial<Record<keyof Step1Data, string>>;
}

const INDUSTRY_CHIPS = ["Fintech / DeFi", "B2B SaaS", "Developer Infrastructure", "AI & ML", "Consumer Tech", "Healthcare"];

export const OnboardingStep1_ClientInfo: React.FC<OnboardingStep1Props> = ({
  data,
  onChange,
  errors,
}) => {
  const updateField = (field: keyof Step1Data, value: string) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="space-y-6">
      <div>
        <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block mb-1">
          Step 01 / Organization Context
        </span>
        <h3 className="text-xl font-extrabold text-slate-950 tracking-tight">Company & Brand Context</h3>
        <p className="text-xs text-slate-500 font-normal mt-1 leading-relaxed text-pretty">
          Tell us about your organization and target market before we begin architectural design exploration.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Input
          label="Company / Product Name"
          placeholder="e.g. Apex Protocols"
          value={data.companyName}
          onChange={(e) => updateField("companyName", e.target.value)}
          error={errors?.companyName}
        />
        <Input
          label="Current Website or Staging URL"
          placeholder="https://apexprotocols.xyz"
          value={data.website}
          onChange={(e) => updateField("website", e.target.value)}
        />
      </div>

      <div className="space-y-2">
        <Input
          label="Primary Industry"
          placeholder="e.g. B2B Developer Infrastructure"
          value={data.industry}
          onChange={(e) => updateField("industry", e.target.value)}
          error={errors?.industry}
        />
        <div className="flex flex-wrap gap-1.5 pt-1">
          {INDUSTRY_CHIPS.map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => updateField("industry", chip)}
              className={`px-2.5 py-1 rounded-md text-[11px] font-medium border transition-colors cursor-pointer ${
                data.industry === chip
                  ? "bg-slate-950 text-white border-slate-950 shadow-2xs"
                  : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
              }`}
            >
              {chip}
            </button>
          ))}
        </div>
      </div>

      <Input
        label="Target Audience & User Personas"
        placeholder="e.g. Senior Staff Engineers, DeFi Liquidity Providers, Enterprise VPs"
        value={data.targetAudience}
        onChange={(e) => updateField("targetAudience", e.target.value)}
        error={errors?.targetAudience}
      />
    </div>
  );
};
