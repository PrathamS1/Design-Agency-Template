import * as React from "react";
import { pricingContent } from "@/content/pricing";
import { Container } from "@/components/ui/Container";

export const PricingHero: React.FC = () => {
  const { hero } = pricingContent;

  return (
    <section className="py-20 md:py-28 border-b border-slate-200 bg-dot-grid bg-white relative overflow-hidden w-full">
      <Container>
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 mb-4 bg-slate-100 px-3.5 py-1.5 rounded-full border border-slate-200 select-none">
            {hero.eyebrow}
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-950 leading-tight mb-6 text-balance">
            {hero.headline}{" "}
            <span className="block font-normal italic text-slate-800 font-serif mt-1 tracking-normal">
              {hero.italicHeadline}
            </span>
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal max-w-[65ch] mx-auto text-pretty">
            {hero.subtitle}
          </p>
        </div>
      </Container>
    </section>
  );
};
