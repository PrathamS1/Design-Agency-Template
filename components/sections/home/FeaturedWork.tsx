"use client";

import * as React from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { homeContent } from "@/content/home";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { FadeIn } from "@/components/ui/FadeIn";

export const FeaturedWork: React.FC = () => {
  const { featuredWork } = homeContent;

  return (
    <section className="py-20 md:py-28 border-b border-slate-200 bg-white">
      <Container>
        <FadeIn>
          <SectionHeading
            eyebrow={featuredWork.eyebrow}
            title="Proven Impact."
            italicTitle="Selected Production Deployments."
            subtitle={featuredWork.subtitle}
          />
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {featuredWork.projects.map((project, idx) => (
            <FadeIn key={project.id} delay={0.1 * idx}>
              <Card
                hoverEffect
                indicatorIndex={idx + 1}
                indicatorTotal={3}
                className="overflow-hidden flex flex-col justify-between border-slate-200 bg-white group h-full"
              >
                {/* Top Banner / Graphic Stage */}
                <div className="h-48 w-full bg-slate-100 p-6 flex flex-col justify-between relative border-b border-slate-200/90 overflow-hidden">
                  <div className="flex items-center justify-between z-10 mr-8">
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, tIdx) => (
                        <Badge key={tIdx} variant="neutral" size="sm" className="bg-white/90 font-medium shadow-2xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    <div className="h-7 w-7 rounded-full bg-white/90 text-slate-900 flex items-center justify-center shadow-2xs group-hover:bg-slate-950 group-hover:text-white transition-colors">
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </div>
                  </div>

                  <span className="text-xs font-bold text-slate-800 uppercase tracking-wider z-10">
                    {project.client}
                  </span>
                </div>

                {/* Body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-slate-950 mb-2 group-hover:text-indigo-950 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs text-slate-600 mb-6 leading-relaxed font-normal text-pretty">
                      {project.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                      <span className="tabular-nums">{project.results}</span>
                    </div>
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
