import * as React from "react";
import { cn } from "@/lib/utils";

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "sm" | "md" | "lg" | "xl" | "full";
}

export const Container: React.FC<ContainerProps> = ({
  className,
  size = "full",
  children,
  ...props
}) => {
  // Full width uncapped with responsive generous padding matching wireframe margins
  return (
    <div
      className={cn("w-full px-6 sm:px-10 md:px-14 lg:px-20 xl:px-28 mx-auto", className)}
      {...props}
    >
      {children}
    </div>
  );
};
