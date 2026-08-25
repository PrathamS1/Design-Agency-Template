"use client";

import * as React from "react";
import { servicesContent } from "@/content/services";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";
import { ServiceCard } from "./ServiceCard";

export const ServicesList: React.FC = () => {
  const { services } = servicesContent;

  return (
    <section className="py-20 md:py-28 border-b border-slate-200 bg-white">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, idx) => (
            <FadeIn key={service.id} delay={0.08 * idx}>
              <ServiceCard
                service={service}
                index={idx + 1}
                total={services.length}
              />
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
};
