import type { Metadata } from "next";
import { ContactHero } from "@/components/sections/contact/ContactHero";
import { ContactForm } from "@/components/sections/contact/ContactForm";
import { ContactInfoCard } from "@/components/sections/contact/ContactInfoCard";
import { ContactMap } from "@/components/sections/contact/ContactMap";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Schedule a sprint consultation or contact the principals at Vanguard Studio.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />

      <section className="py-16 md:py-24 bg-white border-b border-slate-200">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
            <div className="lg:col-span-5">
              <ContactInfoCard />
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 bg-slate-50">
        <Container>
          <ContactMap />
        </Container>
      </section>
    </>
  );
}
