"use client";

import * as React from "react";
import { aboutContent } from "@/content/about";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { FadeIn } from "@/components/ui/FadeIn";

export const AgencyTimeline: React.FC = () => {
  const { timeline } = aboutContent;

  return (
    <section className="py-20 md:py-28 bg-slate-50/70 bg-dot-grid">
      <Container>
        <FadeIn>
          <SectionHeading
            eyebrow={timeline.eyebrow}
            title="Studio Evolution."
            italicTitle="Milestones Along The Journey."
            align="center"
          />
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {timeline.items.map((item, idx) => (
            <FadeIn key={idx} delay={0.08 * idx}>
              <Card
                hoverEffect
                indicatorIndex={idx + 1}
                indicatorTotal={4}
                className="p-7 bg-white border-slate-200 h-full"
              >
                <span className="text-2xl font-extrabold text-slate-900 font-mono block mb-2 tabular-nums">
                  {item.year}
                </span>
                <h4 className="text-sm font-bold text-slate-950 mb-2">{item.title}</h4>
                <p className="text-xs text-slate-500 leading-relaxed font-normal text-pretty">{item.description}</p>
              </Card>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
};
