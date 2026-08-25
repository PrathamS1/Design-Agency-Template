"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface NavItemProps {
  href: string;
  label: string;
  icon: LucideIcon;
  badge?: string | number;
  exact?: boolean;
}

export const NavItem: React.FC<NavItemProps> = ({
  href,
  label,
  icon: Icon,
  badge,
  exact = false,
}) => {
  const pathname = usePathname();
  const isActive = exact ? pathname === href : pathname.startsWith(href);

  return (
    <Link
      href={href}
      className={cn(
        "flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-150 group",
        isActive
          ? "bg-slate-950 text-white shadow-xs font-bold"
          : "text-slate-600 hover:text-slate-950 hover:bg-slate-100/80"
      )}
    >
      <div className="flex items-center gap-3">
        <Icon
          className={cn(
            "h-4 w-4 transition-colors",
            isActive ? "text-white" : "text-slate-500 group-hover:text-slate-900"
          )}
        />
        <span>{label}</span>
      </div>

      {badge !== undefined && (
        <span
          className={cn(
            "px-1.5 py-0.5 rounded-md text-[10px] font-mono font-bold",
            isActive
              ? "bg-white/20 text-white"
              : "bg-slate-200 text-slate-700"
          )}
        >
          {badge}
        </span>
      )}
    </Link>
  );
};
