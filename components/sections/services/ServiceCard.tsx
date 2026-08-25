import * as React from "react";
import Link from "next/link";
import { Check, ArrowRight, LayoutGrid, Component, Sparkles, Globe } from "lucide-react";
import { ServiceItem } from "@/types/content";
import { ROUTES } from "@/lib/constants";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

const iconMap = {
  LayoutGrid,
  Component,
  Sparkles,
  Globe,
};

export interface ServiceCardProps {
  service: ServiceItem;
  index?: number;
  total?: number;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({
  service,
  index = 1,
  total = 4,
}) => {
  const Icon = iconMap[service.iconName as keyof typeof iconMap] || LayoutGrid;

  return (
    <Card
      hoverEffect
      indicatorIndex={index}
      indicatorTotal={total}
      className="p-8 flex flex-col justify-between border-slate-200 bg-white h-full"
    >
      <div>
        <div className="flex items-center justify-between mb-6 mr-8">
          <div className="h-12 w-12 rounded-2xl bg-slate-100 border border-slate-200 text-slate-900 flex items-center justify-center">
            <Icon className="h-6 w-6" />
          </div>
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-900 border border-slate-200 tabular-nums">
            {service.startingPrice}
          </span>
        </div>

        <h3 className="text-xl font-bold text-slate-950 mb-3">{service.title}</h3>
        <p className="text-xs text-slate-600 leading-relaxed mb-6 font-normal text-pretty">{service.description}</p>

        <div className="mb-6">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-3">
            Deliverables & Scope
          </span>
          <ul className="space-y-2.5">
            {service.deliverables.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-700 font-medium">
                <Check className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="pt-6 border-t border-slate-100 flex flex-col gap-4">
        <div className="text-xs text-slate-500">
          <strong className="text-slate-800">Ideal For: </strong>
          {service.idealFor}
        </div>

        <Link href={ROUTES.CONTACT} className="w-full">
          <Button variant="outline" size="sm" className="w-full justify-between group">
            <span>Book sprint consultation</span>
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </Link>
      </div>
    </Card>
  );
};
