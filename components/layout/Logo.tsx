import * as React from "react";
import Link from "next/link";
import { ROUTES } from "@/lib/constants";
import { siteConfig } from "@/content/site-config";
import { cn } from "@/lib/utils";

export interface LogoProps {
  className?: string;
  isLink?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ className, isLink = true }) => {
  const content = (
    <div className={cn("flex items-center gap-2.5 group cursor-pointer select-none", className)}>
      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-950 text-white font-bold text-sm shadow-xs group-hover:bg-slate-800 transition-colors">
        <span>V</span>
      </div>
      <div className="flex flex-col">
        <span className="text-sm font-extrabold tracking-tight text-slate-950 uppercase">
          {siteConfig.name}
        </span>
      </div>
    </div>
  );

  if (!isLink) return content;

  return (
    <Link href={ROUTES.HOME} className="inline-block focus:outline-none">
      {content}
    </Link>
  );
};
