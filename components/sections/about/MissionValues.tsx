"use client";

import * as React from "react";
import { Compass, Code2, Zap, TrendingUp } from "lucide-react";
import { aboutContent } from "@/content/about";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card, CardTitle, CardDescription } from "@/components/ui/Card";
import { FadeIn } from "@/components/ui/FadeIn";

const iconMap = {
  Compass,
  Code2,
  Zap,
  TrendingUp,
};

export const MissionValues: React.FC = () => {
  const { values } = aboutContent;

  return (
    <section className="py-20 md:py-28 bg-slate-50/70 border-b border-slate-200 bg-dot-grid">
      <Container>
        <FadeIn>
          <SectionHeading
            eyebrow={values.eyebrow}
            title="Guiding Principles."
            italicTitle="How We Think & Deliver."
          />
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.items.map((item, idx) => {
            const Icon = iconMap[item.iconName as keyof typeof iconMap] || Compass;
            return (
              <FadeIn key={idx} delay={0.08 * idx}>
                <Card
                  hoverEffect
                  indicatorIndex={idx + 1}
                  indicatorTotal={4}
                  className="p-7 flex flex-col justify-between bg-white h-full"
                >
                  <div>
                    <div className="h-10 w-10 rounded-xl bg-slate-100 border border-slate-200 text-slate-900 flex items-center justify-center mb-5">
                      <Icon className="h-5 w-5" />
                    </div>
                    <CardTitle className="text-base font-bold text-slate-950 mb-2">{item.title}</CardTitle>
                    <CardDescription className="text-pretty">{item.description}</CardDescription>
                  </div>
                </Card>
              </FadeIn>
            );
          })}
        </div>
      </Container>
    </section>
  );
};
