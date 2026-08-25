import * as React from "react";
import { aboutContent } from "@/content/about";
import { Container } from "@/components/ui/Container";

export const AboutHero: React.FC = () => {
  const { hero } = aboutContent;

  return (
    <section className="py-20 md:py-28 border-b border-slate-200 bg-dot-grid bg-white relative overflow-hidden">
      <Container>
        <div className="max-w-4xl">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 mb-4 bg-slate-100 px-3 py-1 rounded-full border border-slate-200 select-none">
            {hero.eyebrow}
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-950 leading-tight mb-8 text-balance">
            Senior Design Precision.{" "}
            <span className="block font-normal italic text-slate-800 font-serif mt-1 tracking-normal">
              Zero Agency Overhead.
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-600 leading-relaxed mb-10 font-normal max-w-[65ch] text-pretty">
            {hero.subtitle}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-slate-200">
            {hero.story.map((paragraph, idx) => (
              <p key={idx} className="text-sm text-slate-600 leading-relaxed font-normal text-pretty">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};
