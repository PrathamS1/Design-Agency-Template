import * as React from "react";
import { siteConfig } from "@/content/site-config";
import { Container } from "@/components/ui/Container";

export const ContactHero: React.FC = () => {
  return (
    <section className="py-20 md:py-28 border-b border-slate-200 bg-dot-grid bg-white relative overflow-hidden">
      <Container>
        <div className="max-w-4xl">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 mb-4 bg-slate-100 px-3 py-1 rounded-full border border-slate-200 select-none">
            Sprint Inquiries
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-950 leading-tight mb-6 text-balance">
            Initiate Project Kickoff.{" "}
            <span className="block font-normal italic text-slate-800 font-serif mt-1 tracking-normal">
              Direct Access to Principals.
            </span>
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed font-normal max-w-[65ch] text-pretty">
            {siteConfig.description}
          </p>
        </div>
      </Container>
    </section>
  );
};
