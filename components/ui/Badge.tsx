import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "success" | "warning" | "error" | "purple" | "neutral";
  size?: "sm" | "md";
  dot?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({
  className,
  variant = "default",
  size = "md",
  dot = false,
  children,
  ...props
}) => {
  const variantStyles = {
    default: "bg-slate-100 text-slate-900 border-slate-200",
    success: "bg-emerald-50 text-emerald-800 border-emerald-200",
    warning: "bg-amber-50 text-amber-800 border-amber-200",
    error: "bg-rose-50 text-rose-800 border-rose-200",
    purple: "bg-purple-50 text-purple-800 border-purple-200",
    neutral: "bg-slate-100 text-slate-600 border-slate-200",
  };

  const dotColorStyles = {
    default: "bg-slate-900",
    success: "bg-emerald-600",
    warning: "bg-amber-600",
    error: "bg-rose-600",
    purple: "bg-purple-600",
    neutral: "bg-slate-400",
  };

  const sizeStyles = {
    sm: "text-[11px] px-2 py-0.5 rounded-md gap-1 font-semibold",
    md: "text-xs px-2.5 py-0.5 rounded-md gap-1.5 font-semibold",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center border select-none tracking-tight shadow-2xs tabular-nums",
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      {...props}
    >
      {dot && <span className={cn("h-1.5 w-1.5 rounded-full shrink-0", dotColorStyles[variant])} />}
      {children}
    </span>
  );
};
