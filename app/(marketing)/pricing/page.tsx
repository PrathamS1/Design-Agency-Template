import type { Metadata } from "next";
import { PricingHero } from "@/components/sections/pricing/PricingHero";
import { EngagementModels } from "@/components/sections/pricing/EngagementModels";
import { InteractiveScopeCalculator } from "@/components/sections/pricing/InteractiveScopeCalculator";
import { EngagementSLAMatrix } from "@/components/sections/pricing/EngagementSLAMatrix";
import { PricingFAQ } from "@/components/sections/pricing/PricingFAQ";
import { CTASection } from "@/components/sections/home/CTASection";

export const metadata: Metadata = {
  title: "Sprint Pricing & Engagement Architecture | Vanguard Studio",
  description:
    "Fixed-allocation design sprints, dedicated studio retainers, and venture transformations. Transparent capital allocation with zero agency bloat.",
};

export default function PricingPage() {
  return (
    <>
      <PricingHero />
      <EngagementModels />
      <InteractiveScopeCalculator />
      <EngagementSLAMatrix />
      <PricingFAQ />
      <CTASection />
    </>
  );
}
