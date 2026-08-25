"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, LayoutGrid, Component, Sparkles, Globe } from "lucide-react";
import { homeContent } from "@/content/home";
import { servicesContent } from "@/content/services";
import { ROUTES } from "@/lib/constants";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card, CardTitle, CardDescription } from "@/components/ui/Card";
import { FadeIn } from "@/components/ui/FadeIn";

const iconMap = {
  LayoutGrid,
  Component,
  Sparkles,
  Globe,
};

export const ServicesPreview: React.FC = () => {
  const { servicesTeaser } = homeContent;
  const { services } = servicesContent;

  return (
    <section className="py-20 md:py-28 border-b border-slate-200 bg-white">
      <Container>
        <FadeIn className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <SectionHeading
            eyebrow={servicesTeaser.eyebrow}
            title="Powerful Capabilities."
            italicTitle="Purpose-Built For Your Scale."
            subtitle={servicesTeaser.subtitle}
            className="mb-0 md:mb-0"
          />

          <Link
            href={ROUTES.SERVICES}
            className="mt-6 md:mt-0 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-800 hover:text-slate-950 transition-colors"
          >
            <span>{servicesTeaser.ctaText}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => {
            const Icon = iconMap[service.iconName as keyof typeof iconMap] || LayoutGrid;
            return (
              <FadeIn key={service.id} delay={0.08 * idx}>
                <Card
                  hoverEffect
                  indicatorIndex={idx + 1}
                  indicatorTotal={4}
                  className="flex flex-col justify-between p-6 h-full"
                >
                  <div>
                    <div className="h-10 w-10 rounded-xl bg-slate-100 border border-slate-200 text-slate-900 flex items-center justify-center mb-5">
                      <Icon className="h-5 w-5" />
                    </div>
                    <CardTitle className="mb-2 text-base font-bold text-slate-900">{service.title}</CardTitle>
                    <CardDescription className="mb-4 text-pretty">{service.description}</CardDescription>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-900">
                    <span className="tabular-nums">{service.startingPrice}</span>
                    <Link href={ROUTES.SERVICES} className="hover:underline flex items-center gap-1 text-slate-600 hover:text-slate-950">
                      Details <ArrowRight className="h-3 w-3" />
                    </Link>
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
