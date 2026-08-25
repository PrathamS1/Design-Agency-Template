"use client";

import * as React from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  Users,
  ReceiptText,
  TrendingUp,
  Plus,
  ArrowLeft,
  Sparkles,
} from "lucide-react";
import { ROUTES } from "@/lib/constants";
import { Logo } from "@/components/layout/Logo";
import { Button } from "@/components/ui/Button";
import { NavItem } from "./NavItem";

export const Sidebar: React.FC = () => {
  return (
    <aside className="w-64 border-r border-slate-200 bg-white flex flex-col justify-between p-5 shrink-0 h-screen sticky top-0">
      {/* Top Branding & Main Nav */}
      <div className="flex flex-col gap-6">
        <div className="px-2 py-1">
          <Logo isLink={false} />
        </div>

        {/* Action Button: New Project */}
        <Link href={ROUTES.NEW_PROJECT} className="w-full">
          <Button variant="primary" size="sm" className="w-full justify-center gap-1.5 font-semibold">
            <Plus className="h-4 w-4" />
            <span>New Project</span>
          </Button>
        </Link>

        {/* Navigation Sections */}
        <div className="flex flex-col gap-1">
          <span className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5 select-none">
            Agency Management
          </span>
          <NavItem href={ROUTES.DASHBOARD} label="Dashboard" icon={LayoutDashboard} exact />
          <NavItem href={ROUTES.CLIENTS} label="Clients" icon={Users} />
          <NavItem href={ROUTES.INVOICES} label="Invoices" icon={ReceiptText} />
          <NavItem href={ROUTES.EARNINGS} label="Earnings" icon={TrendingUp} />
        </div>
      </div>

      {/* Bottom Footer Section */}
      <div className="flex flex-col gap-3 pt-4 border-t border-slate-100">
        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col gap-1">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
            <Sparkles className="h-3.5 w-3.5 text-slate-900" />
            <span>Client Share Mode</span>
          </div>
          <p className="text-[11px] text-slate-500 leading-tight">
            Share token links allow clients to track milestones without login.
          </p>
        </div>

        <Link
          href={ROUTES.HOME}
          className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-slate-600 hover:text-slate-950 hover:bg-slate-50 rounded-lg transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Marketing Site</span>
        </Link>
      </div>
    </aside>
  );
};
