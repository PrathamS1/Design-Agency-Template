"use client";

import * as React from "react";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";

export interface Step2Data {
  primaryObjective: string;
  competitors: string;
  figmaOrDriveUrl: string;
  brandGuidelinesUrl: string;
  additionalNotes: string;
}

export interface OnboardingStep2Props {
  data: Step2Data;
  onChange: (data: Step2Data) => void;
  errors?: Partial<Record<keyof Step2Data, string>>;
}

const BENCHMARK_CHIPS = ["Linear", "Stripe", "Raycast", "Vercel", "Pentagram", "Apple"];

export const OnboardingStep2_ProjectDetails: React.FC<OnboardingStep2Props> = ({
  data,
  onChange,
  errors,
}) => {
  const updateField = (field: keyof Step2Data, value: string) => {
    onChange({ ...data, [field]: value });
  };

  const addBenchmarkChip = (chip: string) => {
    const current = data.competitors.trim();
    if (!current) {
      updateField("competitors", chip);
    } else if (!current.includes(chip)) {
      updateField("competitors", `${current}, ${chip}`);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block mb-1">
          Step 02 / Creative Objectives
        </span>
        <h3 className="text-xl font-extrabold text-slate-950 tracking-tight">Project Goals & Asset Vault</h3>
        <p className="text-xs text-slate-500 font-normal mt-1 leading-relaxed text-pretty">
          Define your core sprint goals and share any existing brand guidelines, design files, or reference benchmarks.
        </p>
      </div>

      <Textarea
        label="Primary Sprint Objective"
        placeholder="What is the single most critical outcome this design sprint must achieve? (e.g. Complete redesign of core dashboard and tokenized design system)"
        rows={3}
        value={data.primaryObjective}
        onChange={(e) => updateField("primaryObjective", e.target.value)}
        error={errors?.primaryObjective}
      />

      <div className="space-y-2">
        <Input
          label="Benchmark & Inspiration Products"
          placeholder="e.g. Linear, Stripe, Uniswap (What products inspire your product aesthetic?)"
          value={data.competitors}
          onChange={(e) => updateField("competitors", e.target.value)}
        />
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          <span className="text-[11px] text-slate-400 font-medium mr-1">Inspirations:</span>
          {BENCHMARK_CHIPS.map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => addBenchmarkChip(chip)}
              className="px-2 py-0.5 rounded text-[10px] font-medium bg-slate-100 text-slate-600 hover:bg-slate-200 border border-slate-200/80 transition-colors cursor-pointer"
            >
              + {chip}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <Input
          label="Figma or Drive Assets Link"
          placeholder="https://figma.com/file/... or Drive link"
          value={data.figmaOrDriveUrl}
          onChange={(e) => updateField("figmaOrDriveUrl", e.target.value)}
        />
        <Input
          label="Brand Guidelines & Logo Link"
          placeholder="https://drive.google.com/..."
          value={data.brandGuidelinesUrl}
          onChange={(e) => updateField("brandGuidelinesUrl", e.target.value)}
        />
      </div>

      <Textarea
        label="Additional Technical or Aesthetic Guidelines"
        placeholder="Any specific typography, light/dark mode requirements, Next.js tech stack constraints, or design rules?"
        rows={2}
        value={data.additionalNotes}
        onChange={(e) => updateField("additionalNotes", e.target.value)}
      />
    </div>
  );
};
