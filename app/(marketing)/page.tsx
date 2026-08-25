import { HeroSection } from "@/components/sections/home/HeroSection";
import { ClientsMarquee } from "@/components/sections/home/ClientsMarquee";
import { ServicesPreview } from "@/components/sections/home/ServicesPreview";
import { ProcessPreview } from "@/components/sections/home/ProcessPreview";
import { FeaturedWork } from "@/components/sections/home/FeaturedWork";
import { Testimonials } from "@/components/sections/home/Testimonials";
import { CTASection } from "@/components/sections/home/CTASection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ClientsMarquee />
      <ServicesPreview />
      <ProcessPreview />
      <FeaturedWork />
      <Testimonials />
      <CTASection />
    </>
  );
}
