import * as React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/content/site-config";
import { ROUTES } from "@/lib/constants";
import { Container } from "@/components/ui/Container";

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-200 bg-white text-slate-600 relative overflow-hidden">
      <Container className="pt-16 sm:pt-20 pb-10">
        {/* Top Split: Brand Editorial on Left, Nav Groups on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-slate-200/80">
          {/* Left Brand Area (Col 1-6) */}
          <div className="lg:col-span-6 space-y-4">
            <Link href={ROUTES.HOME} className="inline-block group">
              <span className="font-serif italic text-3xl sm:text-4xl text-slate-950 font-normal tracking-tight group-hover:text-slate-700 transition-colors">
                Vanguard
              </span>
            </Link>

            <p className="text-xs sm:text-sm text-slate-500 max-w-md leading-relaxed font-normal text-pretty">
              Every design system arrives with the tokens and engineering specs it was built from. Fixed sprint allocations, zero agency bloat.
            </p>

            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 pt-2 font-medium">
              <span>{siteConfig.location}</span>
              <span className="text-slate-300">•</span>
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-slate-950 font-semibold hover:underline"
              >
                {siteConfig.email}
              </a>
            </div>
          </div>

          {/* Right Navigation Columns (Col 7-12) */}
          <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {/* Column 1: Studio Pages */}
            <div className="space-y-3">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block">
                Studio
              </span>
              <ul className="space-y-2 text-xs">
                {siteConfig.navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-slate-600 hover:text-slate-950 transition-colors font-medium"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Portal & Inquiries */}
            <div className="space-y-3">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block">
                Portal
              </span>
              <ul className="space-y-2 text-xs">
                <li>
                  <Link
                    href={ROUTES.DASHBOARD}
                    className="text-slate-950 font-semibold hover:underline inline-flex items-center gap-1"
                  >
                    <span>Client Portal</span>
                    <ArrowUpRight className="h-3 w-3 text-slate-400" />
                  </Link>
                </li>
                <li>
                  <Link
                    href={ROUTES.PRICING}
                    className="text-slate-600 hover:text-slate-950 transition-colors font-medium"
                  >
                    Sprint Pricing
                  </Link>
                </li>
                <li>
                  <Link
                    href={ROUTES.CONTACT}
                    className="text-slate-600 hover:text-slate-950 transition-colors font-medium"
                  >
                    Book Kickoff
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Social Network */}
            <div className="space-y-3 col-span-2 sm:col-span-1">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block">
                Connect
              </span>
              <ul className="space-y-2 text-xs">
                {siteConfig.socialLinks.map((social) => (
                  <li key={social.platform}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-600 hover:text-slate-950 transition-colors flex items-center justify-between group max-w-[100px] font-medium"
                    >
                      <span>{social.platform}</span>
                      <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Middle Metadata & Copyright */}
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <p className="font-medium text-slate-500 text-center sm:text-right">
            Precision digital craftsmanship for modern software ventures
          </p>
        </div>
      </Container>

      {/* Monumental Outline Typography Watermark */}
      <div className="w-full border-t border-slate-100 select-none overflow-hidden flex items-center justify-center pt-3 pb-2 sm:pt-6 sm:pb-4 pointer-events-none">
        <span className="font-serif font-light uppercase tracking-[0.22em] text-[13vw] leading-none text-transparent [-webkit-text-stroke:1px_#cbd5e1] whitespace-nowrap pl-4">
          Vanguard
        </span>
      </div>
    </footer>
  );
};
