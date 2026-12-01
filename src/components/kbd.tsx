import type * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib";
import { radius, tone } from "./variants";

const kbdVariants = cva(
  "border border-transparent font-mono text-[0.875em] whitespace-nowrap",
  {
    variants: {
      variant: {
        outline: "border-border bg-muted-subtle",
        soft: "bg-muted",
        plain: "bg-transparent",
      },
      size: {
        sm: "px-1 py-0.5",
        md: "px-1.5 py-0.5",
        lg: "px-2 py-1",
      },
      radius,
      tone,
    },
    defaultVariants: {
      variant: "outline",
      size: "md",
      radius: "none",
      tone: "base",
    },
  },
);

export type KbdProps = React.HTMLAttributes<HTMLElement> &
  VariantProps<typeof kbdVariants> & {
    asChild?: boolean;
    ref?: React.Ref<HTMLElement>;
  };

export function Kbd({
  asChild = false,
  variant,
  size,
  radius,
  tone,
  ref,
  className,
  ...props
}: KbdProps) {
  const Comp = asChild ? Slot : "kbd";

  return (
    <Comp
      ref={ref}
      className={cn(kbdVariants({ variant, size, radius, tone }), className)}
      {...props}
    />
  );
}
