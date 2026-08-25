import type { Metadata } from "next";
import { ServicesHero } from "@/components/sections/services/ServicesHero";
import { ServicesList } from "@/components/sections/services/ServicesList";
import { ServiceFAQ } from "@/components/sections/services/ServiceFAQ";
import { CTASection } from "@/components/sections/home/CTASection";

export const metadata: Metadata = {
  title: "Our Services & Capabilities",
  description: "Explore Vanguard Studio's product design, design systems, visual identity, and frontend engineering services.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServicesList />
      <ServiceFAQ />
      <CTASection />
    </>
  );
}
