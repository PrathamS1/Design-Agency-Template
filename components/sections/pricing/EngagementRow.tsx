"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, ArrowRight, Sparkles, ChevronDown, Calendar } from "lucide-react";
import { PricingTier } from "@/content/pricing";
import { ROUTES } from "@/lib/constants";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { CardDotIndicator } from "@/components/ui/CardDotIndicator";
import { SprintTimelineDrawer } from "./SprintTimelineDrawer";

export interface EngagementRowProps {
  tier: PricingTier;
  index: number;
}

export const EngagementRow: React.FC<EngagementRowProps> = ({ tier, index }) => {
  const [isExpanded, setIsExpanded] = React.useState(false);

  return (
    <div
      className={`rounded-2xl border bg-white transition-all duration-200 shadow-xs relative overflow-hidden ${
        tier.popular ? "border-slate-950 ring-1 ring-slate-950/10 shadow-lg" : "border-slate-200 hover:border-slate-300"
      }`}
    >
      {tier.popular && (
        <div className="bg-slate-950 text-white text-[11px] font-bold px-6 py-1.5 flex items-center justify-between tracking-wide">
          <div className="flex items-center gap-2">
            <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
            <span>Most Selected by Series A & Growth Stage Founders</span>
          </div>
          <span className="text-slate-400 font-mono text-[10px] uppercase">Signature Studio Model</span>
        </div>
      )}

      <div className="p-6 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Index, Title, Price, CTA */}
          <div className="lg:col-span-4 flex flex-col justify-between h-full space-y-5 lg:border-r lg:border-slate-100 lg:pr-8">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-xs font-bold text-slate-400">STAGE {tier.index}</span>
                <CardDotIndicator current={index + 1} total={3} />
              </div>
              <h3 className="text-2xl font-extrabold text-slate-950 tracking-tight">{tier.name}</h3>
              <p className="text-xs font-serif italic text-slate-600 mt-0.5">{tier.tagline}</p>
              {tier.capacity && (
                <div className="flex items-center gap-2 mt-2.5">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[11px] font-semibold text-slate-600">{tier.capacity}</span>
                </div>
              )}
            </div>

            <div>
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-4xl font-extrabold text-slate-950 tracking-tight font-sans tabular-nums">{tier.price}</span>
                <span className="text-xs text-slate-500 font-medium">{tier.period}</span>
              </div>
              <Badge variant="neutral" size="sm" className="mb-4">Velocity: {tier.velocity}</Badge>
              <Link href={ROUTES.CONTACT} className="block w-full">
                <Button variant={tier.popular ? "primary" : "secondary"} size="md" className="w-full justify-center gap-2 font-semibold">
                  <span>{tier.ctaText}</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Middle Column: Scope & Deliverables */}
          <div className="lg:col-span-5 space-y-4 lg:border-r lg:border-slate-100 lg:pr-8">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">Architecture Scope</span>
              <p className="text-xs text-slate-700 leading-relaxed font-normal text-pretty">{tier.description}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {tier.deliverables.map((item, dIdx) => (
                <div key={dIdx} className="flex items-start gap-2 text-xs text-slate-800 font-medium">
                  <Check className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="text-pretty">{item}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-1.5 pt-2">
              {tier.tags.map((tag) => (
                <span key={tag} className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[10px] font-semibold border border-slate-200/80">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column: Best For & Cadence Button */}
          <div className="lg:col-span-3 flex flex-col justify-between h-full space-y-5">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">Target Stage & Team</span>
              <p className="text-xs text-slate-700 font-medium leading-relaxed text-pretty">{tier.idealFor}</p>
            </div>

            <button
              type="button"
              onClick={() => setIsExpanded(!isExpanded)}
              className="flex items-center justify-between w-full px-4 py-2.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-800 transition-colors cursor-pointer select-none"
            >
              <div className="flex items-center gap-2">
                <Calendar className="h-3.5 w-3.5 text-slate-500" />
                <span>{isExpanded ? "Hide Sprint Cadence" : "View Sprint Cadence"}</span>
              </div>
              <motion.div animate={{ rotate: isExpanded ? 180 : 0 }} transition={{ duration: 0.2 }}>
                <ChevronDown className="h-4 w-4 text-slate-400" />
              </motion.div>
            </button>
          </div>
        </div>

        <SprintTimelineDrawer isExpanded={isExpanded} timeline={tier.timelineBreakdown} />
      </div>
    </div>
  );
};
