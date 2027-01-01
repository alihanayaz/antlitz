import type * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib";
import { radius } from "./variants";

const popoverVariants = cva(
  [
    "max-h-[calc(100dvh-0.5rem)] border border-transparent text-sm text-foreground",
    "not-supports-[position-area:bottom]:m-auto",
    "opacity-0 not-open:hidden open:opacity-100",
    "motion-safe:transition-[opacity,display,overlay] motion-safe:transition-discrete motion-safe:starting:open:opacity-0",
  ],
  {
    variants: {
      variant: {
        solid: "bg-(--solid) text-(--solid-foreground) solid-surface",
        soft: "bg-muted",
        outline: "border-border bg-background",
      },
      size: {
        sm: "p-3",
        md: "p-4",
        lg: "p-5",
      },
      side: {
        start:
          "me-1 [position-try-fallbacks:flip-inline,flip-block,flip-block_flip-inline]",
        end: "ms-1 [position-try-fallbacks:flip-inline,flip-block,flip-block_flip-inline]",
        top: "mb-1 [position-try-fallbacks:flip-block,flip-inline,flip-block_flip-inline]",
        bottom:
          "mt-1 [position-try-fallbacks:flip-block,flip-inline,flip-block_flip-inline]",
      },
      radius,
    },
    defaultVariants: {
      variant: "outline",
      size: "md",
      radius: "base",
    },
  },
);

const areas = {
  start: {
    start: "[position-area:self-x-start_span-self-y-end]",
    center: "[position-area:self-x-start]",
    end: "[position-area:self-x-start_span-self-y-start]",
  },
  end: {
    start: "[position-area:self-x-end_span-self-y-end]",
    center: "[position-area:self-x-end]",
    end: "[position-area:self-x-end_span-self-y-start]",
  },
  top: {
    start: "[position-area:top_span-self-x-end]",
    center: "[position-area:top]",
    end: "[position-area:top_span-self-x-start]",
  },
  bottom: {
    start: "[position-area:bottom_span-self-x-end]",
    center: "[position-area:bottom]",
    end: "[position-area:bottom_span-self-x-start]",
  },
};

export type PopoverProps = Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "id" | "popover"
> &
  VariantProps<typeof popoverVariants> & {
    as?: "div" | "span";
    id: string;
    popover?: "auto" | "manual" | "hint";
    side?: "start" | "end" | "top" | "bottom";
    align?: "start" | "center" | "end";
    ref?: React.Ref<HTMLDivElement>;
  };

export function Popover({
  as = "div",
  id,
  popover = "auto",
  variant,
  size,
  side = "bottom",
  align = "start",
  radius,
  ref,
  className,
  ...props
}: PopoverProps) {
  const Comp = as as React.ElementType;

  return (
    <Comp
      ref={ref}
      id={id}
      popover={popover}
      className={cn(
        popoverVariants({ variant, size, side, radius }),
        areas[side][align],
        className,
      )}
      {...props}
    />
  );
}
