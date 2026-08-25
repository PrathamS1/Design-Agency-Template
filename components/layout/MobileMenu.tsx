"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight, LayoutDashboard } from "lucide-react";
import { siteConfig } from "@/content/site-config";
import { ROUTES } from "@/lib/constants";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export const MobileMenu: React.FC = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const pathname = usePathname();

  React.useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <div className="md:hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 text-slate-700 hover:text-slate-950 rounded-lg hover:bg-slate-100 transition-colors"
        aria-label="Toggle menu"
      >
        {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>

      {isOpen && (
        <div className="fixed inset-0 top-16 z-40 bg-white/98 backdrop-blur-xl border-t border-slate-200 p-6 flex flex-col justify-between animate-in fade-in slide-in-from-top-4 duration-200 shadow-xl">
          <nav className="flex flex-col gap-2">
            {siteConfig.navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-colors",
                    isActive
                      ? "bg-slate-100 text-slate-950 font-bold"
                      : "text-slate-600 hover:text-slate-950 hover:bg-slate-50"
                  )}
                >
                  <span>{link.label}</span>
                  <ArrowRight className="h-4 w-4 opacity-50" />
                </Link>
              );
            })}
          </nav>

          <div className="flex flex-col gap-3 pt-6 border-t border-slate-200">
            <Link href={ROUTES.DASHBOARD} className="w-full">
              <Button variant="outline" size="md" className="w-full justify-center">
                <LayoutDashboard className="h-4 w-4" />
                Agency Portal (Admin)
              </Button>
            </Link>
            <Link href={ROUTES.CONTACT} className="w-full">
              <Button variant="primary" size="md" className="w-full justify-center">
                {siteConfig.ctaPrimaryText}
              </Button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};
