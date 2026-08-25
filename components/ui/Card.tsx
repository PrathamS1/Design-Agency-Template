import * as React from "react";
import { cn } from "@/lib/utils";
import { CardDotIndicator } from "./CardDotIndicator";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverEffect?: boolean;
  dotsAccent?: boolean;
  indicatorIndex?: number; // 1-indexed count
  indicatorTotal?: number; // total elements (3: linear, 4: square 2x2, 5-6: pyramid)
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  (
    {
      className,
      hoverEffect = false,
      dotsAccent = false,
      indicatorIndex,
      indicatorTotal,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={cn(
          "relative rounded-xl bg-white border border-slate-200/90 text-slate-900 card-elevation transition-all duration-200",
          hoverEffect && "card-elevation-hover hover:border-slate-300",
          className
        )}
        {...props}
      >
        {indicatorIndex !== undefined && indicatorTotal !== undefined ? (
          <div className="absolute top-4 right-4">
            <CardDotIndicator current={indicatorIndex} total={indicatorTotal} />
          </div>
        ) : dotsAccent ? (
          <div className="absolute top-4 right-4">
            <CardDotIndicator current={1} total={3} />
          </div>
        ) : null}
        {children}
      </div>
    );
  }
);
Card.displayName = "Card";

export const CardHeader: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  className,
  children,
  ...props
}) => (
  <div className={cn("p-5 pb-2.5 flex flex-col gap-1", className)} {...props}>
    {children}
  </div>
);

export const CardTitle: React.FC<React.HTMLAttributes<HTMLHeadingElement>> = ({
  className,
  children,
  ...props
}) => (
  <h3 className={cn("text-sm font-bold text-slate-950 tracking-tight", className)} {...props}>
    {children}
  </h3>
);

export const CardDescription: React.FC<React.HTMLAttributes<HTMLParagraphElement>> = ({
  className,
  children,
  ...props
}) => (
  <p className={cn("text-xs text-slate-500 leading-relaxed font-normal text-pretty", className)} {...props}>
    {children}
  </p>
);

export const CardContent: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  className,
  children,
  ...props
}) => (
  <div className={cn("p-5 pt-0", className)} {...props}>
    {children}
  </div>
);

export const CardFooter: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  className,
  children,
  ...props
}) => (
  <div className={cn("p-5 pt-0 flex items-center border-t border-slate-100 mt-4", className)} {...props}>
    {children}
  </div>
);
