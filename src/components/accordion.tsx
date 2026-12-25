import type * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib";
import { radius } from "./variants";

const accordionVariants = cva(
  [
    "overflow-hidden",
    "[&>details]:border-border [&>details]:rounded-none [&>details]:border-0",
    "[&>details:not(:last-child)]:border-b",
  ],
  {
    variants: {
      variant: {
        outline: "border-border border",
        plain: "",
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
