"use client";

import * as React from "react";
import { Quote, Star } from "lucide-react";
import { homeContent } from "@/content/home";
import { testimonials } from "@/content/testimonials";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { FadeIn } from "@/components/ui/FadeIn";

export const Testimonials: React.FC = () => {
  const { testimonials: teaser } = homeContent;

  return (
    <section className="py-20 md:py-28 bg-slate-50/70 border-b border-slate-200 bg-dot-grid">
      <Container>
        <FadeIn>
          <SectionHeading
            eyebrow={teaser.eyebrow}
            title="Client Endorsements."
            italicTitle="Partners Who Built With Vanguard."
            subtitle={teaser.subtitle}
            align="center"
          />
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {testimonials.map((item, idx) => (
            <FadeIn key={item.id} delay={0.09 * idx}>
              <Card
                hoverEffect
                indicatorIndex={idx + 1}
                indicatorTotal={3}
                className="p-7 flex flex-col justify-between bg-white h-full"
              >
                <div>
                  <div className="flex items-center justify-between mb-4 mr-8">
                    <Quote className="h-6 w-6 text-slate-300" />
                    <div className="flex items-center gap-1 text-amber-500">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-slate-700 italic leading-relaxed mb-6 font-serif text-pretty">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-5 border-t border-slate-100">
                  <div className="h-10 w-10 rounded-full bg-slate-900 text-white font-bold text-xs flex items-center justify-center shrink-0">
                    {item.author.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-slate-950">{item.author}</span>
                    <span className="text-[11px] text-slate-500 font-medium">
                      {item.role}, {item.company}
                    </span>
                  </div>
                </div>
              </Card>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
};
