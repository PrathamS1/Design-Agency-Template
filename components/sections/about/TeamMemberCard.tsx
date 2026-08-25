import * as React from "react";
import { TeamMember } from "@/types/content";
import { Card } from "@/components/ui/Card";

export interface TeamMemberCardProps {
  member: TeamMember;
  index?: number;
  total?: number;
}

export const TeamMemberCard: React.FC<TeamMemberCardProps> = ({
  member,
  index = 1,
  total = 4,
}) => {
  return (
    <Card
      hoverEffect
      indicatorIndex={index}
      indicatorTotal={total}
      className="p-7 flex flex-col justify-between border-slate-200 bg-white h-full"
    >
      <div>
        <div className="h-16 w-16 rounded-2xl bg-slate-900 text-white font-bold text-lg flex items-center justify-center mb-5 shadow-xs">
          {member.name.split(" ").map((n) => n[0]).join("")}
        </div>
        <h3 className="text-base font-bold text-slate-950 mb-1">{member.name}</h3>
        <span className="text-xs text-slate-600 font-semibold uppercase tracking-wider block mb-3">
          {member.role}
        </span>
        <p className="text-xs text-slate-500 leading-relaxed font-normal text-pretty">{member.bio}</p>
      </div>
    </Card>
  );
};
