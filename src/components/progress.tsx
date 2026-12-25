import type * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib";
import { radius } from "./variants";

const progressVariants = cva(
  [
    "bg-muted w-full overflow-hidden",
    "forced-colors:outline forced-colors:-outline-offset-1",
  ],
  {
    variants: {
      size: {
        sm: "h-1",
        md: "h-2",
        lg: "h-3",
      },
      radius,
    },
    defaultVariants: {
      size: "md",
      radius: "base",
    },
  },
);

const indicatorVariants = cva(
  "h-full transition-[inline-size] forced-colors:bg-[Highlight]",
  {
    variants: {
      variant: {
        solid: "bg-primary",
        danger: "bg-danger",
      },
    },
    defaultVariants: {
      variant: "solid",
    },
  },
);

export type ProgressProps = Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "children"
> &
  VariantProps<typeof progressVariants> &
  VariantProps<typeof indicatorVariants> & {
    value: number;
    max?: number;
    ref?: React.Ref<HTMLDivElement>;
  };

export function Progress({
  value,
  max = 100,
  variant,
  size,
  radius,
  ref,
  className,
  ...props
}: ProgressProps) {
  const ceiling = Math.max(max, 0);
  const clamped = Math.min(Math.max(value || 0, 0), ceiling);
  const ratio = ceiling > 0 ? clamped / ceiling : 0;

  return (
    <div
      ref={ref}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={ceiling}
      aria-valuenow={clamped}
      className={cn(progressVariants({ size, radius }), className)}
      {...props}
    >
      <div
        className={indicatorVariants({ variant })}
        style={{ inlineSize: `${ratio * 100}%` }}
      />
    </div>
  );
}
