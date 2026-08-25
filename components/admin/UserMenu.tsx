"use client";

import * as React from "react";
import Link from "next/link";
import { User, LogOut, ChevronDown } from "lucide-react";
import { ROUTES } from "@/lib/constants";

export const UserMenu: React.FC = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2.5 p-1.5 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
        aria-label="User profile menu"
      >
        <div className="h-8 w-8 rounded-xl bg-slate-950 text-white font-bold text-xs flex items-center justify-center shadow-2xs">
          JD
        </div>
        <div className="hidden lg:flex flex-col text-left">
          <span className="text-xs font-bold text-slate-950 leading-none">James Vance</span>
          <span className="text-[10px] text-slate-500 font-medium">Design Director</span>
        </div>
        <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 rounded-xl bg-white border border-slate-200 p-1.5 shadow-xl z-50 animate-in fade-in slide-in-from-top-2 duration-150">
          <div className="px-3 py-2 border-b border-slate-100 mb-1 lg:hidden">
            <span className="text-xs font-bold text-slate-950 block">James Vance</span>
            <span className="text-[10px] text-slate-500">Design Director</span>
          </div>

          <Link
            href={ROUTES.DASHBOARD}
            className="flex items-center gap-2 px-3 py-2 text-xs font-medium text-slate-700 hover:text-slate-950 hover:bg-slate-50 rounded-lg transition-colors"
            onClick={() => setIsOpen(false)}
          >
            <User className="h-4 w-4 text-slate-400" />
            <span>Studio Profile</span>
          </Link>

          <Link
            href={ROUTES.HOME}
            className="flex items-center gap-2 px-3 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 rounded-lg transition-colors mt-1"
            onClick={() => setIsOpen(false)}
          >
            <LogOut className="h-4 w-4 text-rose-500" />
            <span>Exit Portal</span>
          </Link>
        </div>
      )}
    </div>
  );
};
