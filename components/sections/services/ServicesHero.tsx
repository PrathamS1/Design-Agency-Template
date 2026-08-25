import * as React from "react";
import { servicesContent } from "@/content/services";
import { Container } from "@/components/ui/Container";

export const ServicesHero: React.FC = () => {
  const { hero } = servicesContent;

  return (
    <section className="py-20 md:py-28 border-b border-slate-200 bg-dot-grid bg-white relative overflow-hidden">
      <Container>
        <div className="max-w-4xl">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 mb-4 bg-slate-100 px-3 py-1 rounded-full border border-slate-200 select-none">
            {hero.eyebrow}
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-950 leading-tight mb-6 text-balance">
            Tailored Design Engagements.{" "}
            <span className="block font-normal italic text-slate-800 font-serif mt-1 tracking-normal">
              Engineered For Rapid Scale.
            </span>
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed font-normal max-w-[65ch] text-pretty">
            {hero.subtitle}
          </p>
        </div>
      </Container>
    </section>
  );
};
