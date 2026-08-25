"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { homeContent } from "@/content/home";
import { processContent } from "@/content/process";
import { ROUTES } from "@/lib/constants";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card, CardTitle, CardDescription } from "@/components/ui/Card";
import { FadeIn } from "@/components/ui/FadeIn";

export const ProcessPreview: React.FC = () => {
  const { processTeaser } = homeContent;
  const previewSteps = processContent.steps.slice(0, 3);

  return (
    <section className="py-20 md:py-28 bg-slate-50/70 border-b border-slate-200 bg-dot-grid">
      <Container>
        <FadeIn className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <SectionHeading
            eyebrow={processTeaser.eyebrow}
            title="Intelligent Methodology."
            italicTitle="Real Business Impact."
            subtitle={processTeaser.subtitle}
            className="mb-0 md:mb-0"
          />

          <Link
            href={ROUTES.PROCESS}
            className="mt-6 md:mt-0 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-800 hover:text-slate-950 transition-colors"
          >
            <span>{processTeaser.ctaText}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {previewSteps.map((step, idx) => (
            <FadeIn key={step.number} delay={0.09 * idx}>
              <Card
                hoverEffect
                indicatorIndex={idx + 1}
                indicatorTotal={3}
                className="p-7 relative overflow-hidden bg-white h-full flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-3xl font-extrabold text-slate-900 font-mono tabular-nums">
                      {step.number}
                    </span>
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-100 text-slate-800 border border-slate-200 mr-8">
                      {step.duration}
                    </span>
                  </div>

                  <CardTitle className="mb-2.5 text-lg font-bold text-slate-950">{step.title}</CardTitle>
                  <CardDescription className="text-pretty">{step.description}</CardDescription>
                </div>
              </Card>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
};
