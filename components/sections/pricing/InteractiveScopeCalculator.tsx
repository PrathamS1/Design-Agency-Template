"use client";

import * as React from "react";
import { Check } from "lucide-react";
import { pricingContent } from "@/content/pricing";
import { formatCurrency } from "@/lib/formatters";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { FadeIn } from "@/components/ui/FadeIn";
import { ScopeSummaryCard } from "./ScopeSummaryCard";

export const InteractiveScopeCalculator: React.FC = () => {
  const { scopeOptions } = pricingContent;
  const [selectedIds, setSelectedIds] = React.useState<string[]>([
    "app-ux",
    "design-system",
  ]);

  const toggleOption = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedItems = scopeOptions.filter((opt) => selectedIds.includes(opt.id));
  const totalWeeks = Math.max(
    2.0,
    selectedItems.reduce((sum, item) => sum + item.weeks, 0)
  );
  const totalPrice = Math.max(
    6000,
    selectedItems.reduce((sum, item) => sum + item.price, 0)
  );

  return (
    <section className="py-20 md:py-28 bg-slate-50/70 border-b border-slate-200 bg-dot-grid w-full">
      <Container>
        <FadeIn className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2 select-none">
            Interactive Estimator
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight text-balance">
            Configure Your Custom Sprint Architecture
          </h2>
          <p className="text-sm text-slate-500 mt-2 font-normal text-pretty">
            Select the specific modules required for your product cycle to project sprint velocity and budget.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start w-full">
          {/* Left: Deliverable Toggles */}
          <div className="lg:col-span-7 space-y-3">
            {scopeOptions.map((opt) => {
              const isSelected = selectedIds.includes(opt.id);
              return (
                <div
                  key={opt.id}
                  onClick={() => toggleOption(opt.id)}
                  className={`p-5 rounded-xl border transition-all duration-150 cursor-pointer flex items-start justify-between gap-4 select-none ${
                    isSelected
                      ? "bg-white border-slate-950 shadow-md ring-1 ring-slate-950/10"
                      : "bg-white/80 border-slate-200 hover:border-slate-300 hover:bg-white"
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <div
                      className={`h-5 w-5 rounded-md border flex items-center justify-center mt-0.5 shrink-0 transition-colors ${
                        isSelected
                          ? "bg-slate-950 border-slate-950 text-white"
                          : "border-slate-300 bg-white"
                      }`}
                    >
                      {isSelected && <Check className="h-3.5 w-3.5" />}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-bold text-slate-950">{opt.title}</span>
                        <Badge variant="neutral" size="sm">{opt.category}</Badge>
                      </div>
                      <p className="text-xs text-slate-500 font-normal leading-relaxed text-pretty">
                        {opt.description}
                      </p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="text-xs font-bold text-slate-950 block tabular-nums">
                      {formatCurrency(opt.price)}
                    </span>
                    <span className="text-[11px] text-slate-400 font-medium tabular-nums">
                      ~{opt.weeks} wks
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Summary Card */}
          <ScopeSummaryCard
            totalWeeks={totalWeeks}
            totalPrice={totalPrice}
            selectedCount={selectedItems.length}
            totalCount={scopeOptions.length}
          />
        </div>
      </Container>
    </section>
  );
};
