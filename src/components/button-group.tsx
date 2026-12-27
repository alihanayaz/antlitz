import type * as React from "react";
import { cn } from "@/lib";

export type ButtonGroupProps = React.HTMLAttributes<HTMLDivElement> & {
  ref?: React.Ref<HTMLDivElement>;
};

export function ButtonGroup({ ref, className, ...props }: ButtonGroupProps) {
  return (
    <div
      ref={ref}
      role="group"
      className={cn(
        "inline-flex",
        "[&>:not(:first-child)]:-ms-px [&>:not(:first-child)]:rounded-s-none [&>:not(:first-child)]:border-s-border",
        "[&>:not(:last-child)]:rounded-e-none",
        "[&>:focus-visible]:z-10 [&>:has(>:focus-visible)]:z-10",
        className,
      )}
      {...props}
    />
  );
}
