import * as React from "react";
import { SprintPhase } from "@/content/pricing";

export interface CardPhasingTimelineProps {
  timeline: SprintPhase[];
}

export const CardPhasingTimeline: React.FC<CardPhasingTimelineProps> = ({ timeline }) => {
  return (
    <div className="pt-6 border-t border-slate-100">
      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-3">
        Sprint Execution Timeline
      </span>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {timeline.map((item, pIdx) => (
          <div
            key={pIdx}
            className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1"
          >
            <span className="text-[10px] font-mono font-bold text-slate-900 uppercase tracking-wider block">
              {item.phase}
            </span>
            <p className="text-xs font-semibold text-slate-800 leading-snug text-pretty">
              {item.title}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
