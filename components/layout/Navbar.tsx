"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/content/site-config";
import { cn } from "@/lib/utils";

export const Navbar: React.FC = () => {
  const pathname = usePathname();

  return (
    <nav className="hidden md:flex items-center gap-7">
      {siteConfig.navLinks.map((link) => {
        const isActive = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "text-xs font-semibold uppercase tracking-wider transition-colors duration-150 py-1",
              isActive
                ? "text-slate-950 border-b-2 border-slate-950 font-bold"
                : "text-slate-600 hover:text-slate-950"
            )}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
};
