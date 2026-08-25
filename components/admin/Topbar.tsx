"use client";

import * as React from "react";
import Link from "next/link";
import {
  Plus,
  Search,
  Menu,
  X,
  LayoutDashboard,
  Users,
  ReceiptText,
  TrendingUp,
  ArrowLeft,
} from "lucide-react";
import { ROUTES } from "@/lib/constants";
import { Button } from "@/components/ui/Button";
import { UserMenu } from "./UserMenu";
import { NavItem } from "./NavItem";

export const Topbar: React.FC = () => {
  const [mobileNavOpen, setMobileNavOpen] = React.useState(false);

  return (
    <>
      <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-200 bg-white/95 backdrop-blur-md px-6 sm:px-8 lg:px-10">
        {/* Left: Mobile Menu Toggle & Search Bar */}
        <div className="flex items-center gap-3 flex-1 max-w-md">
          <button
            onClick={() => setMobileNavOpen(!mobileNavOpen)}
            className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileNavOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <div className="relative w-full">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Quick search clients, sprints, or invoices..."
              className="w-full rounded-lg bg-slate-50 border border-slate-200 pl-10 pr-4 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-slate-900 focus:outline-none transition-colors shadow-2xs"
            />
          </div>
        </div>

        {/* Right Controls: New Project CTA + User Menu */}
        <div className="flex items-center gap-3">
          <Link href={ROUTES.NEW_PROJECT} className="hidden sm:block">
            <Button variant="primary" size="sm" className="gap-1 font-semibold">
              <Plus className="h-3.5 w-3.5" />
              <span>Create Sprint</span>
            </Button>
          </Link>

          <div className="h-5 w-[1px] bg-slate-200 hidden sm:block" />

          <UserMenu />
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      {mobileNavOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-slate-950/30 backdrop-blur-xs flex flex-col justify-start pt-16">
          <div className="bg-white border-b border-slate-200 p-5 space-y-4 shadow-xl">
            <div className="flex flex-col gap-1">
              <span className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1 select-none">
                Navigation
              </span>
              <div onClick={() => setMobileNavOpen(false)}>
                <NavItem href={ROUTES.DASHBOARD} label="Dashboard" icon={LayoutDashboard} exact />
              </div>
              <div onClick={() => setMobileNavOpen(false)}>
                <NavItem href={ROUTES.CLIENTS} label="Clients" icon={Users} />
              </div>
              <div onClick={() => setMobileNavOpen(false)}>
                <NavItem href={ROUTES.INVOICES} label="Invoices" icon={ReceiptText} />
              </div>
              <div onClick={() => setMobileNavOpen(false)}>
                <NavItem href={ROUTES.EARNINGS} label="Earnings" icon={TrendingUp} />
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
              <Link
                href={ROUTES.HOME}
                onClick={() => setMobileNavOpen(false)}
                className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-slate-600 hover:text-slate-950 hover:bg-slate-50 rounded-lg transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Marketing Site</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
