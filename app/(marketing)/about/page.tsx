import type { Metadata } from "next";
import { AboutHero } from "@/components/sections/about/AboutHero";
import { MissionValues } from "@/components/sections/about/MissionValues";
import { TeamGrid } from "@/components/sections/about/TeamGrid";
import { AgencyTimeline } from "@/components/sections/about/AgencyTimeline";
import { CTASection } from "@/components/sections/home/CTASection";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Vanguard Studio's leadership team, design principles, and founding story.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <MissionValues />
      <TeamGrid />
      <AgencyTimeline />
      <CTASection />
    </>
  );
}
