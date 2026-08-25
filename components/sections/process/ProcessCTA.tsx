import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { processContent } from "@/content/process";
import { ROUTES } from "@/lib/constants";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export const ProcessCTA: React.FC = () => {
  const { cta } = processContent;

  return (
    <section className="py-20 md:py-28 bg-slate-50/70 bg-dot-grid">
      <Container>
        <div className="rounded-3xl bg-slate-950 text-white p-8 sm:p-12 md:p-16 text-center shadow-xl max-w-4xl mx-auto relative overflow-hidden">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
            {cta.title}
          </h2>
          <p className="text-base sm:text-lg text-slate-300 max-w-xl mx-auto mb-8 font-normal">
            {cta.subtitle}
          </p>

          <Link href={ROUTES.CONTACT}>
            <Button variant="secondary" size="lg" className="rounded-2xl gap-2 font-bold bg-white hover:bg-slate-100 text-slate-950">
              <span>{cta.buttonText}</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </Container>
    </section>
  );
};
