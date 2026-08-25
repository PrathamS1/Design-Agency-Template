"use client";

import * as React from "react";
import { aboutContent } from "@/content/about";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/ui/FadeIn";
import { TeamMemberCard } from "./TeamMemberCard";

export const TeamGrid: React.FC = () => {
  const { team } = aboutContent;

  return (
    <section className="py-20 md:py-28 border-b border-slate-200 bg-white">
      <Container>
        <FadeIn>
          <SectionHeading
            eyebrow={team.eyebrow}
            title="Studio Principals."
            italicTitle="Senior Collective."
            subtitle={team.subtitle}
          />
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.members.map((member, idx) => (
            <FadeIn key={idx} delay={0.08 * idx}>
              <TeamMemberCard member={member} index={idx + 1} total={team.members.length} />
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
};
