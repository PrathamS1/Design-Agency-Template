import type { Metadata } from "next";
import { ProcessHero } from "@/components/sections/process/ProcessHero";
import { ProcessTimeline } from "@/components/sections/process/ProcessTimeline";
import { CTASection } from "@/components/sections/home/CTASection";

export const metadata: Metadata = {
  title: "Our Process & Methodology",
  description: "Learn how Vanguard Studio delivers high-velocity product design and engineering sprints in 5 predictable phases.",
};

export default function ProcessPage() {
  return (
    <>
      <ProcessHero />
      <ProcessTimeline />
      <CTASection />
    </>
  );
}
