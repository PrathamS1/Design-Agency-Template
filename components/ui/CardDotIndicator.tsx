import * as React from "react";
import { cn } from "@/lib/utils";

export interface CardDotIndicatorProps {
  current: number; // 1-indexed (e.g. 1, 2, 3...)
  total: number;   // total count (e.g. 3, 4, 5, 6...)
  className?: string;
}

export const CardDotIndicator: React.FC<CardDotIndicatorProps> = ({
  current,
  total,
  className,
}) => {
  const isDark = (dotIndex: number) => dotIndex <= current;

  const dotClass = (dotIndex: number) =>
    cn(
      "h-1.5 w-1.5 rounded-full transition-colors duration-200",
      isDark(dotIndex) ? "bg-slate-900" : "bg-slate-300"
    );

  // 3 Items: Linear horizontal dots
  if (total === 3) {
    return (
      <div className={cn("flex items-center gap-1 select-none", className)} aria-hidden="true">
        {[1, 2, 3].map((dot) => (
          <span key={dot} className={dotClass(dot)} />
        ))}
      </div>
    );
  }

  // 4 Items: 2x2 Square Grid
  if (total === 4) {
    return (
      <div className={cn("grid grid-cols-2 gap-1 w-fit select-none", className)} aria-hidden="true">
        {[1, 2, 3, 4].map((dot) => (
          <span key={dot} className={dotClass(dot)} />
        ))}
      </div>
    );
  }

  // 5 Items: Pyramid / 2-3 staggered format
  if (total === 5) {
    return (
      <div className={cn("flex flex-col items-center gap-1 w-fit select-none", className)} aria-hidden="true">
        <div className="flex items-center gap-1">
          {[1, 2].map((dot) => (
            <span key={dot} className={dotClass(dot)} />
          ))}
        </div>
        <div className="flex items-center gap-1">
          {[3, 4, 5].map((dot) => (
            <span key={dot} className={dotClass(dot)} />
          ))}
        </div>
      </div>
    );
  }

  // 6 Items: True Pyramid format (1 top, 2 middle, 3 bottom)
  if (total === 6) {
    return (
      <div className={cn("flex flex-col items-center gap-1 w-fit select-none", className)} aria-hidden="true">
        <div className="flex justify-center">
          <span className={dotClass(1)} />
        </div>
        <div className="flex justify-center gap-1">
          {[2, 3].map((dot) => (
            <span key={dot} className={dotClass(dot)} />
          ))}
        </div>
        <div className="flex justify-center gap-1">
          {[4, 5, 6].map((dot) => (
            <span key={dot} className={dotClass(dot)} />
          ))}
        </div>
      </div>
    );
  }

  // Fallback for N items: wrap grid
  return (
    <div className={cn("flex items-center gap-1 select-none flex-wrap max-w-[36px]", className)} aria-hidden="true">
      {Array.from({ length: total }, (_, i) => i + 1).map((dot) => (
        <span key={dot} className={dotClass(dot)} />
      ))}
    </div>
  );
};
