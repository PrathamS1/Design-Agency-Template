"use client";

import * as React from "react";
import Link from "next/link";
import { Check, ArrowRight, Sparkles } from "lucide-react";
import { pricingContent } from "@/content/pricing";
import { ROUTES } from "@/lib/constants";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { CardDotIndicator } from "@/components/ui/CardDotIndicator";

export const ComparisonPricingGrid: React.FC = () => {
  const { tiers } = pricingContent;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch w-full">
      {tiers.map((tier, idx) => (
        <div
          key={tier.id}
          className={`flex flex-col justify-between rounded-2xl border bg-white transition-all duration-200 overflow-hidden ${
            tier.popular
              ? "border-slate-950 ring-1 ring-slate-950/15 shadow-xl relative"
              : "border-slate-200/90 hover:border-slate-300 shadow-2xs"
          }`}
        >
          {tier.popular && (
            <div className="bg-slate-950 text-white text-[11px] font-bold px-6 py-2 flex items-center justify-between tracking-wide">
              <div className="flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
                <span>Most Selected</span>
              </div>
              <span className="text-slate-400 font-mono text-[10px] uppercase">Retainer</span>
            </div>
          )}

          <div className="p-7 sm:p-9 flex flex-col justify-between h-full space-y-8">
            <div>
              {/* Header Meta */}
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="font-mono text-xs font-bold text-slate-400">STAGE {tier.index}</span>
                <CardDotIndicator current={idx + 1} total={3} />
              </div>

              <h3 className="text-xl font-extrabold text-slate-950 tracking-tight">{tier.name}</h3>
              <p className="text-xs font-serif italic text-slate-600 mt-1 mb-5">{tier.tagline}</p>

              {/* Price & Velocity */}
              <div className="mb-6 pb-6 border-b border-slate-100">
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-4xl font-extrabold text-slate-950 tracking-tight font-sans tabular-nums">
                    {tier.price}
                  </span>
                  <span className="text-xs text-slate-500 font-medium">{tier.period}</span>
                </div>
                <Badge variant={tier.popular ? "default" : "neutral"} size="sm">
                  Velocity: {tier.velocity}
                </Badge>
              </div>

              {/* Action Button */}
              <Link href={ROUTES.CONTACT} className="block w-full mb-8">
                <Button
                  variant={tier.popular ? "primary" : "secondary"}
                  size="md"
                  className="w-full justify-center gap-2 font-bold shadow-xs"
                >
                  <span>{tier.ctaText}</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>

              {/* Deliverables Checklist */}
              <div className="space-y-3 mb-6">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                  Included Capabilities
                </span>
                {tier.deliverables.map((item, dIdx) => (
                  <div key={dIdx} className="flex items-start gap-2.5 text-xs text-slate-800 font-medium">
                    <Check className="h-4 w-4 text-slate-950 shrink-0 mt-0.5" />
                    <span className="text-pretty">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Target Team & Tags */}
            <div className="pt-6 border-t border-slate-100 space-y-3">
              <div className="text-xs text-slate-600">
                <strong className="text-slate-950">Target Team: </strong>
                <span>{tier.idealFor}</span>
              </div>
              <div className="flex flex-wrap gap-1">
                {tier.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[10px] font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
