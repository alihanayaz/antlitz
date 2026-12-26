import type * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib";
import { radius } from "./variants";

const accordionVariants = cva(
  [
    "[&>details]:rounded-none [&>details]:border-0 [&>details]:border-border",
    "[&>details:not(:last-child)]:border-b",
  ],
  {
    variants: {
      variant: {
        outline: "overflow-hidden border border-border",
        plain: "overflow-hidden",
        flush: [
          "[&>details]:overflow-x-visible [&>details]:overflow-y-clip",
          "[&>details>:not(summary)]:px-0 [&>details>summary]:-mx-2 [&>details>summary]:px-2",
        ],
      },
      radius,
    },
    defaultVariants: {
      variant: "outline",
      radius: "base",
    },
  },
);

export type AccordionProps = React.HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof accordionVariants> & {
    ref?: React.Ref<HTMLDivElement>;
  };

export function Accordion({
  variant,
  radius,
  ref,
  className,
  ...props
}: AccordionProps) {
  return (
    <div
      ref={ref}
      className={cn(accordionVariants({ variant, radius }), className)}
      {...props}
    />
  );
}
