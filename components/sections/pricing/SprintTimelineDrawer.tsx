"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SprintPhase } from "@/content/pricing";

export interface SprintTimelineDrawerProps {
  isExpanded: boolean;
  timeline: SprintPhase[];
}

export const SprintTimelineDrawer: React.FC<SprintTimelineDrawerProps> = ({
  isExpanded,
  timeline,
}) => {
  return (
    <AnimatePresence initial={false}>
      {isExpanded && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
          className="overflow-hidden"
        >
          <div className="pt-6 mt-6 border-t border-slate-100">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-4">
              Phased Sprint Execution Matrix
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {timeline.map((item, pIdx) => (
                <div
                  key={pIdx}
                  className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1"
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
        </motion.div>
      )}
    </AnimatePresence>
  );
};
