"use client";

import * as React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

export interface ButtonProps extends Omit<HTMLMotionProps<"button">, "children"> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  children: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      isLoading = false,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center font-bold tracking-tight whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 disabled:opacity-50 disabled:pointer-events-none cursor-pointer select-none";

    const variants = {
      // Obsidian button
      primary:
        "bg-slate-950 text-white hover:bg-slate-800 border border-slate-950 shadow-xs active:bg-slate-900",
      // Pure White elevated secondary button
      secondary:
        "bg-white text-slate-950 hover:bg-slate-50 border border-slate-300 shadow-2xs active:bg-slate-100",
      // Clean Outline button
      outline:
        "border border-slate-300 bg-transparent text-slate-800 hover:bg-slate-100 hover:text-slate-950 hover:border-slate-400 active:bg-slate-200/60",
      // Ghost button
      ghost:
        "text-slate-700 hover:bg-slate-100 hover:text-slate-950 active:bg-slate-200/60",
      // Danger button
      danger:
        "bg-rose-600 text-white hover:bg-rose-500 border border-rose-600 shadow-xs active:bg-rose-700",
    };

    const sizes = {
      sm: "min-h-[36px] px-3.5 py-2 text-xs rounded-lg gap-2",
      md: "min-h-[44px] px-5 py-2.5 text-xs sm:text-sm rounded-xl gap-2",
      lg: "min-h-[48px] px-6 sm:px-7 py-3 text-sm sm:text-base rounded-xl gap-2.5",
    };

    return (
      <motion.button
        ref={ref}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.1, ease: "easeOut" }}
        disabled={disabled || isLoading}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {isLoading ? (
          <div className="flex items-center gap-2">
            <svg
              className="animate-spin h-4 w-4 text-current"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            <span>Processing...</span>
          </div>
        ) : (
          children
        )}
      </motion.button>
    );
  }
);

Button.displayName = "Button";
