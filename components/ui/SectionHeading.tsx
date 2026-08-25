import * as React from "react";
import { cn } from "@/lib/utils";

export interface SectionHeadingProps extends React.HTMLAttributes<HTMLDivElement> {
  eyebrow?: string;
  title: string;
  italicTitle?: string;
  subtitle?: string;
  align?: "left" | "center" | "right";
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  className,
  eyebrow,
  title,
  italicTitle,
  subtitle,
  align = "left",
  ...props
}) => {
  const alignmentStyles = {
    left: "text-left items-start",
    center: "text-center items-center mx-auto",
    right: "text-right items-end ml-auto",
  };

  return (
    <div
      className={cn("flex flex-col max-w-4xl mb-12 md:mb-16", alignmentStyles[align], className)}
      {...props}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3.5 bg-slate-100 px-3 py-1 rounded-full border border-slate-200 select-none">
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-950 leading-[1.15] text-balance">
        {title}
        {italicTitle && (
          <span className="block font-normal italic text-slate-800 font-serif mt-1 tracking-normal">
            {italicTitle}
          </span>
        )}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-[65ch] font-normal text-pretty">
          {subtitle}
        </p>
      )}
    </div>
  );
};
