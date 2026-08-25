"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Zap, Sparkles, Mail } from "lucide-react";
import { homeContent } from "@/content/home";
import { siteConfig } from "@/content/site-config";
import { ROUTES } from "@/lib/constants";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";

export const CTASection: React.FC = () => {
  const { cta } = homeContent;

  return (
    <section className="py-24 md:py-32 bg-white border-t border-slate-200 relative overflow-hidden bg-dot-grid w-full">
      <Container>
        <FadeIn>
          <div className="rounded-3xl bg-slate-50 border border-slate-200/90 p-8 sm:p-14 lg:p-20 text-center shadow-xs relative overflow-hidden w-full">
            {/* Top Label */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-slate-700 text-xs font-semibold uppercase tracking-wider mb-8 shadow-2xs select-none">
              <span>Next Quarter Sprint Slots Open</span>
            </div>

            {/* Editorial Headline */}
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-950 mb-6 max-w-4xl mx-auto leading-tight text-balance">
              Let&apos;s Engineer Something{" "}
              <span className="font-normal italic text-slate-800 font-serif">
                Category-Defining.
              </span>
            </h2>

            {/* Subheading */}
            <p className="text-base sm:text-lg text-slate-600 max-w-[65ch] mx-auto mb-10 leading-relaxed font-normal text-pretty">
              {cta.subheadline}
            </p>

            {/* Direct CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
              <Link href={ROUTES.CONTACT} className="w-full sm:w-auto">
                <Button variant="primary" size="lg" className="w-full sm:w-auto px-8 gap-2 font-bold shadow-sm whitespace-nowrap">
                  <span>Start A Project</span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </Button>
              </Link>

              <Link href={ROUTES.PRICING} className="w-full sm:w-auto">
                <Button variant="secondary" size="lg" className="w-full sm:w-auto px-8 gap-2 font-bold shadow-2xs whitespace-nowrap bg-white">
                  <span>View Sprint Models & Pricing</span>
                </Button>
              </Link>
            </div>

            {/* Direct Email Line */}
            <div className="flex items-center justify-center gap-2 text-xs text-slate-500 mb-12">
              <Mail className="h-3.5 w-3.5 text-slate-400" />
              <span>Direct principal inquiries:</span>
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-semibold text-slate-900 hover:underline"
              >
                {siteConfig.email}
              </a>
            </div>

            {/* 3 Quiet Trust Guarantees */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-10 border-t border-slate-200/80 text-left max-w-4xl mx-auto">
              <div className="p-4 rounded-xl bg-white border border-slate-200/80 space-y-1">
                <span className="font-mono text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                  01 // RESPONSE
                </span>
                <span className="text-xs font-bold text-slate-950 block">48-Hour Sprint Kickoff</span>
                <p className="text-[11px] text-slate-500 leading-normal">
                  Rapid proposal & sprint roadmapping within two business days.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white border border-slate-200/80 space-y-1">
                <span className="font-mono text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                  02 // TALENT
                </span>
                <span className="text-xs font-bold text-slate-950 block">100% Senior Principals</span>
                <p className="text-[11px] text-slate-500 leading-normal">
                  Direct senior execution. Zero junior handoffs or outsourced staff.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white border border-slate-200/80 space-y-1">
                <span className="font-mono text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                  03 // IP RIGHTS
                </span>
                <span className="text-xs font-bold text-slate-950 block">Complete Source & IP Transfer</span>
                <p className="text-[11px] text-slate-500 leading-normal">
                  Full ownership of all Figma tokens, assets, and Next.js repository code.
                </p>
              </div>
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
};
