import * as React from "react";
import { cn } from "@/lib/utils";

export interface DividerProps extends React.HTMLAttributes<HTMLHRElement> {
  orientation?: "horizontal" | "vertical";
}

export const Divider: React.FC<DividerProps> = ({
  className,
  orientation = "horizontal",
  ...props
}) => {
  if (orientation === "vertical") {
    return (
      <div
        className={cn("w-[1px] bg-slate-200 self-stretch my-1", className)}
        role="separator"
        aria-orientation="vertical"
      />
    );
  }

  return (
    <hr
      className={cn("w-full border-t border-slate-200 my-8", className)}
      {...props}
    />
  );
};
