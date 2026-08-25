import * as React from "react";
import { siteConfig } from "@/content/site-config";
import { Card } from "@/components/ui/Card";

export const ContactMap: React.FC = () => {
  return (
    <Card className="p-8 border-slate-200 bg-dot-grid bg-white text-center flex flex-col items-center justify-center min-h-[220px]" dotsAccent>
      <span className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
        Global Asynchronous Studio
      </span>
      <h4 className="text-lg font-bold text-slate-950 mb-2">
        {siteConfig.location} • Distributed Worldwide
      </h4>
      <p className="text-xs text-slate-600 max-w-md leading-relaxed font-normal">
        Operating across US Eastern, Pacific, and European working timezones with asynchronous Figma workflows.
      </p>
    </Card>
  );
};
