"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Layers, Globe, TrendingUp, CheckCircle2 } from "lucide-react";
import { homeContent } from "@/content/home";
import { ROUTES } from "@/lib/constants";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FadeIn } from "@/components/ui/FadeIn";
import { HeroHubDiagram } from "./HeroHubDiagram";

export const HeroSection: React.FC = () => {
  const { hero } = homeContent;

  return (
    <section className="relative pt-16 pb-20 md:pt-24 md:pb-28 border-b border-slate-200 bg-dot-grid bg-white">
      <Container className="relative z-10">
        {/* Headline and Intro */}
        <FadeIn className="flex flex-col items-center text-center mx-auto mb-12 md:mb-16">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-950 leading-[1.12] mb-6 text-balance">
            We Engineer Digital Products That{" "}
            <span className="block font-normal italic text-slate-800 font-serif mt-1 tracking-normal">
              Redefine Your Market Authority
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 max-w-[65ch] mx-auto mb-10 leading-relaxed font-normal text-pretty">
            {hero.subheadline}
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5 w-full sm:w-auto">
            <Link href={ROUTES.CONTACT}>
              <Button variant="primary" size="lg" className="rounded-2xl shadow-md font-semibold">
                <span>Request A Consultation</span>
              </Button>
            </Link>

            <Link
              href={ROUTES.SERVICES}
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-slate-950 group transition-colors px-3 py-2"
            >
              <span>Explore Capabilities</span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </FadeIn>

        {/* Central Architecture Hub Diagram */}
        <FadeIn delay={0.15}>
          <HeroHubDiagram />
        </FadeIn>

        {/* 4 Elevated Metric Cards with 2x2 Square Dot Indicators */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 max-w-6xl mx-auto">
          {hero.metrics.map((metric, idx) => (
            <FadeIn key={idx} delay={0.1 + idx * 0.08}>
              <Card
                hoverEffect
                indicatorIndex={idx + 1}
                indicatorTotal={4}
                className="p-6 text-center flex flex-col items-center justify-between h-full"
              >
                <div className="h-9 w-9 rounded-xl bg-slate-100 border border-slate-200 text-slate-800 flex items-center justify-center mb-3">
                  {idx === 0 && <Layers className="h-4 w-4" />}
                  {idx === 1 && <Globe className="h-4 w-4" />}
                  {idx === 2 && <TrendingUp className="h-4 w-4" />}
                  {idx === 3 && <CheckCircle2 className="h-4 w-4" />}
                </div>
                <span className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight font-sans tabular-nums">
                  {metric.value}
                </span>
                <span className="text-xs text-slate-500 mt-2 font-medium text-pretty">
                  {metric.label}
                </span>
              </Card>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
};
