"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { pricingContent } from "@/content/pricing";
import { Container } from "@/components/ui/Container";
import { FullWidthEngagementCard } from "./FullWidthEngagementCard";
import { ComparisonPricingGrid } from "./ComparisonPricingGrid";
import { PricingViewToggle, PricingViewMode } from "./PricingViewToggle";
import { AbstractSprintIllustration } from "./visuals/AbstractSprintIllustration";
import { AbstractRetainerIllustration } from "./visuals/AbstractRetainerIllustration";
import { AbstractVentureIllustration } from "./visuals/AbstractVentureIllustration";

export const EngagementModels: React.FC = () => {
  const { tiers } = pricingContent;
  const [viewMode, setViewMode] = React.useState<PricingViewMode>("showcase");

  const illustrations = [
    <AbstractSprintIllustration key="sprint" />,
    <AbstractRetainerIllustration key="retainer" />,
    <AbstractVentureIllustration key="venture" />,
  ];

  return (
    <section className="py-20 md:py-28 border-b border-slate-200 bg-white w-full">
      <Container>
        {/* Section Header & Right-Side View Switcher Toggle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2 select-none">
              Architectural Engagement Suite
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight text-balance">
              Select Your Sprint Structure
            </h2>
            <p className="text-sm text-slate-500 mt-2 font-normal text-pretty max-w-xl">
              Transparent capital structures, dedicated principal leads, and predictable sprint velocity.
            </p>
          </div>

          {/* View Toggle on Right */}
          <div className="shrink-0">
            <PricingViewToggle mode={viewMode} onChange={setViewMode} />
          </div>
        </div>

        {/* Dynamic View Mode Content */}
        <AnimatePresence mode="wait">
          {viewMode === "showcase" ? (
            <motion.div
              key="showcase-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-12 w-full"
            >
              {tiers.map((tier, idx) => (
                <FullWidthEngagementCard
                  key={tier.id}
                  tier={tier}
                  index={idx}
                  illustration={illustrations[idx]}
                />
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="comparison-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="w-full"
            >
              <ComparisonPricingGrid />
            </motion.div>
          )}
        </AnimatePresence>
      </Container>
    </section>
  );
};
