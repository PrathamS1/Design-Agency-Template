import * as React from "react";
import { Check } from "lucide-react";
import { ProcessStepItem } from "@/types/content";
import { Card } from "@/components/ui/Card";

export interface ProcessStepProps {
  step: ProcessStepItem;
  index: number;
  total?: number;
}

export const ProcessStep: React.FC<ProcessStepProps> = ({ step, index, total = 5 }) => {
  return (
    <Card
      hoverEffect
      indicatorIndex={index + 1}
      indicatorTotal={total}
      className="p-8 flex flex-col justify-between border-slate-200 bg-white relative h-full"
    >
      <div>
        <div className="flex items-center justify-between mb-6 mr-8">
          <div className="flex items-center gap-3">
            <span className="text-3xl sm:text-4xl font-extrabold text-slate-950 font-mono tabular-nums">
              {step.number}
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {step.step}
            </span>
          </div>

          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-100 text-slate-800 border border-slate-200">
            {step.duration}
          </span>
        </div>

        <h3 className="text-xl font-bold text-slate-950 mb-3">{step.title}</h3>
        <p className="text-xs text-slate-600 leading-relaxed mb-6 font-normal text-pretty">{step.description}</p>

        <div className="pt-4 border-t border-slate-100">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-3">
            Key Deliverables
          </span>
          <ul className="space-y-2">
            {step.deliverables.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-700 font-medium">
                <Check className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Card>
  );
};
