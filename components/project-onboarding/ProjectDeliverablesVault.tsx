"use client";

import * as React from "react";
import { ExternalLink, Layers, Code2, MessageSquare, ReceiptText, FolderOpen } from "lucide-react";
import { Card } from "@/components/ui/Card";

export interface ProjectDeliverablesVaultProps {
  projectName: string;
}

export const ProjectDeliverablesVault: React.FC<ProjectDeliverablesVaultProps> = ({ projectName }) => {
  const links = [
    {
      title: "Figma Design System & Canvas",
      desc: "Live design tokens, components & interactive views",
      icon: Layers,
      href: "https://figma.com",
      status: "Active Sync",
      accent: "text-purple-600 bg-purple-50 border-purple-100",
    },
    {
      title: "GitHub Next.js Repository PRs",
      desc: "Production TypeScript components ready for merge",
      icon: Code2,
      href: "https://github.com",
      status: "Weekly Drops",
      accent: "text-slate-900 bg-slate-100 border-slate-200",
    },
    {
      title: "Private Slack & Loom Channel",
      desc: "Async design reviews and direct principal messaging",
      icon: MessageSquare,
      href: "https://slack.com",
      status: "Connected",
      accent: "text-emerald-600 bg-emerald-50 border-emerald-100",
    },
    {
      title: "Sprint Invoices & Agreements",
      desc: "Download signed SOWs, IP transfers & receipts",
      icon: ReceiptText,
      href: "#invoices",
      status: "Paid",
      accent: "text-blue-600 bg-blue-50 border-blue-100",
    },
  ];

  return (
    <Card className="p-6 sm:p-8 bg-white border-slate-200 shadow-2xs space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <FolderOpen className="h-4 w-4 text-slate-900" />
          <h3 className="text-sm font-bold text-slate-950 uppercase tracking-wide">
            Shared Project Vault & Deliverables
          </h3>
        </div>
        <span className="text-[10px] font-mono text-slate-400 font-bold uppercase">4 LIVE CHANNELS</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {links.map((item, idx) => {
          const Icon = item.icon;
          return (
            <a
              key={idx}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-xl border border-slate-200/90 hover:border-slate-300 hover:bg-slate-50/50 transition-all flex items-start justify-between gap-3 group select-none"
            >
              <div className="flex items-start gap-3">
                <div className={`h-8 w-8 rounded-lg border flex items-center justify-center shrink-0 ${item.accent}`}>
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-950 group-hover:text-indigo-600 transition-colors">
                      {item.title}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 font-normal leading-normal mt-0.5">
                    {item.desc}
                  </p>
                </div>
              </div>

              <ExternalLink className="h-3.5 w-3.5 text-slate-400 group-hover:text-slate-900 transition-colors shrink-0 mt-1" />
            </a>
          );
        })}
      </div>
    </Card>
  );
};
