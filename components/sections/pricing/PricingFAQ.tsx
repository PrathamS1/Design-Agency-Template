"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { pricingContent } from "@/content/pricing";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils";

export const PricingFAQ: React.FC = () => {
  const { faqs } = pricingContent;
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="py-20 md:py-28 bg-slate-50/70 border-b border-slate-200 bg-dot-grid w-full">
      <Container>
        <SectionHeading
          eyebrow="Financial & Logistics FAQ"
          title="Common Inquiries."
          italicTitle="Capital Structure & Retainer Terms."
          align="center"
        />

        <div className="flex flex-col gap-4 max-w-4xl mx-auto">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <Card
                key={idx}
                className={cn(
                  "overflow-hidden transition-colors duration-200 cursor-pointer bg-white border-slate-200",
                  isOpen && "border-slate-300 shadow-md"
                )}
                onClick={() => toggle(idx)}
              >
                <div className="p-6 sm:p-7 flex items-center justify-between">
                  <h4 className="text-base sm:text-lg font-bold text-slate-950 pr-4">{faq.question}</h4>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                    className="text-slate-500 shrink-0"
                  >
                    <ChevronDown className="h-5 w-5" />
                  </motion.div>
                </div>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 sm:px-7 pb-6 sm:pb-7 pt-0 text-sm sm:text-base text-slate-600 leading-relaxed border-t border-slate-100 font-normal">
                        <p className="pt-4 text-pretty">{faq.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
};
