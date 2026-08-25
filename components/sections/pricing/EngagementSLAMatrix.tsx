"use client";

import * as React from "react";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { pricingContent } from "@/content/pricing";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";

export const EngagementSLAMatrix: React.FC = () => {
  const { slaMatrix } = pricingContent;

  return (
    <section className="py-20 md:py-28 border-b border-slate-200 bg-white w-full">
      <Container>
        <FadeIn className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2 select-none">
            The Vanguard Standard
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight text-balance">
            Design Studio Engineering SLA
          </h2>
          <p className="text-sm text-slate-500 mt-2 font-normal text-pretty">
            How our principal-led sprint model compares to legacy agency overhead and marketplaces.
          </p>
        </FadeIn>

        <div className="w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/80">
                  <th className="py-4 px-6 font-bold text-slate-950 w-1/4">Capability / Standard</th>
                  <th className="py-4 px-6 font-extrabold text-slate-950 bg-slate-100/70 border-x border-slate-200 w-1/3">
                    <div className="flex items-center gap-1.5">
                      <ShieldCheck className="h-4 w-4 text-slate-900" />
                      <span>Vanguard Studio</span>
                    </div>
                  </th>
                  <th className="py-4 px-6 font-semibold text-slate-500 w-1/5">Traditional Agency</th>
                  <th className="py-4 px-6 font-semibold text-slate-500 w-1/5">Freelance Marketplace</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {slaMatrix.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-4 px-6 font-bold text-slate-900">{row.feature}</td>
                    <td className="py-4 px-6 font-bold text-slate-950 bg-slate-50/40 border-x border-slate-200">
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{row.vanguard}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-slate-500 font-normal">{row.traditional}</td>
                    <td className="py-4 px-6 text-slate-500 font-normal">{row.freelancer}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Container>
    </section>
  );
};
