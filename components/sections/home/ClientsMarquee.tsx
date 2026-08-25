"use client";

import * as React from "react";
import { homeContent } from "@/content/home";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";

export const ClientsMarquee: React.FC = () => {
  const { marquee } = homeContent;

  return (
    <section className="py-10 bg-slate-50 border-b border-slate-200 overflow-hidden">
      <Container>
        <FadeIn>
          <p className="text-center text-xs font-bold uppercase tracking-wider text-slate-500 mb-6 select-none">
            {marquee.title}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-14">
            {marquee.clients.map((client, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2.5 text-slate-700 hover:text-slate-950 transition-colors font-bold text-sm md:text-base tracking-tight select-none cursor-default"
              >
                <div className="h-2 w-2 rounded-full bg-slate-900" />
                <span>{client}</span>
              </div>
            ))}
          </div>
        </FadeIn>
      </Container>
    </section>
  );
};
