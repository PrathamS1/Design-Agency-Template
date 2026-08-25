"use client";

import * as React from "react";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { PricingTier } from "@/content/pricing";
import { ROUTES } from "@/lib/constants";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { CardDotIndicator } from "@/components/ui/CardDotIndicator";
import { CardPhasingTimeline } from "./CardPhasingTimeline";

export interface FullWidthEngagementCardProps {
  tier: PricingTier;
  index: number;
  illustration: React.ReactNode;
}

export const FullWidthEngagementCard: React.FC<FullWidthEngagementCardProps> = ({
  tier,
  index,
  illustration,
}) => {
  return (
    <div
      className={`w-full rounded-2xl border bg-white transition-all duration-200 overflow-hidden ${
        tier.popular
          ? "border-slate-950 ring-1 ring-slate-950/10 shadow-lg"
          : "border-slate-200/90 hover:border-slate-300 shadow-2xs"
      }`}
    >
      <div className="p-6 sm:p-10 lg:p-12 space-y-8">
        {/* Top Header Meta */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="font-mono text-xs font-bold text-slate-400">STAGE {tier.index}</span>
              <span className="text-slate-300">/</span>
              <Badge variant={tier.popular ? "default" : "neutral"} size="sm">
                {tier.badge}
              </Badge>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
              {tier.name}
            </h3>
            <p className="text-xs sm:text-sm font-serif italic text-slate-600 mt-1 font-normal">
              {tier.tagline}
            </p>
          </div>

          <div className="shrink-0 flex items-center sm:flex-col sm:items-end justify-between gap-2">
            <CardDotIndicator current={index + 1} total={3} />
            <span className="text-xs font-medium text-slate-500">Velocity: {tier.velocity}</span>
          </div>
        </div>

        {/* 2-Column Split: Illustration on LEFT, Content on RIGHT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left: Minimal Abstract Illustration (Col 1-5) */}
          <div className="lg:col-span-5 flex flex-col justify-between">{illustration}</div>

          {/* Right: Rich Structured Content (Col 6-12) */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div>
              {/* Price Callout */}
              <div className="flex items-baseline gap-3 mb-4">
                <span className="text-4xl sm:text-5xl font-extrabold text-slate-950 tracking-tight font-sans tabular-nums">
                  {tier.price}
                </span>
                <span className="text-xs sm:text-sm text-slate-500 font-medium">{tier.period}</span>
              </div>

              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal text-pretty mb-6">
                {tier.description}
              </p>

              {/* Included Architecture Deliverables */}
              <div className="space-y-2.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                  Included Architecture Deliverables
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {tier.deliverables.map((item, dIdx) => (
                    <div key={dIdx} className="flex items-start gap-2 text-xs text-slate-800 font-medium">
                      <Check className="h-3.5 w-3.5 text-slate-900 shrink-0 mt-0.5" />
                      <span className="text-pretty">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Actions & Tags */}
            <div className="space-y-4 pt-5 border-t border-slate-100">
              <div className="flex flex-wrap gap-1.5">
                {tier.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[10px] font-medium border border-slate-200/80"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                <Link href={ROUTES.CONTACT} className="w-full sm:w-auto shrink-0">
                  <Button
                    variant={tier.popular ? "primary" : "secondary"}
                    size="md"
                    className="w-full sm:w-auto justify-center gap-2 font-bold shadow-xs whitespace-nowrap px-6"
                  >
                    <span>{tier.ctaText}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </Button>
                </Link>
                <p className="text-[11px] text-slate-500 max-w-xs text-pretty">
                  <strong className="text-slate-900 font-semibold">Target Team: </strong>
                  {tier.idealFor}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Horizontal Phasing */}
        <CardPhasingTimeline timeline={tier.timelineBreakdown} />
      </div>
    </div>
  );
};
