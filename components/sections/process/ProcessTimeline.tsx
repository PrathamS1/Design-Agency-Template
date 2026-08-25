"use client";

import * as React from "react";
import { processContent } from "@/content/process";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";
import { ProcessStep } from "./ProcessStep";

export const ProcessTimeline: React.FC = () => {
  const { steps } = processContent;

  return (
    <section className="py-20 md:py-28 border-b border-slate-200 bg-white">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step, idx) => (
            <FadeIn key={step.number} delay={0.08 * idx}>
              <ProcessStep step={step} index={idx} total={steps.length} />
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
};
