import type * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib";
import { radius } from "./variants";

const popoverVariants = cva(
  [
    "text-foreground m-auto border border-transparent text-sm",
    "supports-[position-area:bottom]:m-0",
    "opacity-0 open:opacity-100",
    "motion-safe:transition-[opacity,display,overlay] motion-safe:transition-discrete motion-safe:starting:open:opacity-0",
  ],
  {
    variants: {
      variant: {
        outline: "border-border bg-background",
        soft: "bg-muted",
        solid: "bg-primary text-primary-foreground",
      },
      size: {
        sm: "p-3",
        md: "p-4",
        lg: "p-5",
      },
      side: {
        top: "supports-[position-area:bottom]:mb-1 supports-[position-area:bottom]:[position-try-fallbacks:flip-block,flip-inline,flip-block_flip-inline]",
        bottom:
          "supports-[position-area:bottom]:mt-1 supports-[position-area:bottom]:[position-try-fallbacks:flip-block,flip-inline,flip-block_flip-inline]",
        start:
          "supports-[position-area:bottom]:me-1 supports-[position-area:bottom]:[position-try-fallbacks:flip-inline,flip-block,flip-block_flip-inline]",
        end: "supports-[position-area:bottom]:ms-1 supports-[position-area:bottom]:[position-try-fallbacks:flip-inline,flip-block,flip-block_flip-inline]",
      },
      align: {
        start: "",
        center: "",
        end: "",
      },
      radius,
    },
    compoundVariants: [
      {
        side: "top",
        align: "start",
        className:
          "supports-[position-area:bottom]:[position-area:top_span-self-x-end]",
      },
      {
        side: "top",
        align: "center",
        className: "supports-[position-area:bottom]:[position-area:top]",
      },
      {
        side: "top",
        align: "end",
        className:
          "supports-[position-area:bottom]:[position-area:top_span-self-x-start]",
      },
      {
        side: "bottom",
        align: "start",
        className:
          "supports-[position-area:bottom]:[position-area:bottom_span-self-x-end]",
      },
      {
        side: "bottom",
        align: "center",
        className: "supports-[position-area:bottom]:[position-area:bottom]",
      },
      {
        side: "bottom",
        align: "end",
        className:
          "supports-[position-area:bottom]:[position-area:bottom_span-self-x-start]",
      },
      {
        side: "start",
        align: "start",
        className:
          "supports-[position-area:bottom]:[position-area:self-x-start_span-self-y-end]",
      },
      {
        side: "start",
        align: "center",
        className:
          "supports-[position-area:bottom]:[position-area:self-x-start]",
      },
      {
        side: "start",
        align: "end",
        className:
          "supports-[position-area:bottom]:[position-area:self-x-start_span-self-y-start]",
      },
      {
        side: "end",
        align: "start",
        className:
          "supports-[position-area:bottom]:[position-area:self-x-end_span-self-y-end]",
      },
      {
        side: "end",
        align: "center",
        className: "supports-[position-area:bottom]:[position-area:self-x-end]",
      },
      {
        side: "end",
        align: "end",
        className:
          "supports-[position-area:bottom]:[position-area:self-x-end_span-self-y-start]",
      },
    ],
    defaultVariants: {
      variant: "outline",
      size: "md",
      side: "bottom",
      align: "start",
      radius: "base",
    },
  },
);

export type PopoverProps = Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "id" | "popover"
> &
  VariantProps<typeof popoverVariants> & {
    id: string;
    popover?: "auto" | "manual" | "hint";
    ref?: React.Ref<HTMLDivElement>;
  };

export function Popover({
  id,
  popover = "auto",
  variant,
  size,
  side,
  align,
  radius,
  ref,
  className,
  ...props
}: PopoverProps) {
  return (
    <div
      ref={ref}
      id={id}
      popover={popover}
      className={cn(
        popoverVariants({ variant, size, side, align, radius }),
        className,
      )}
      {...props}
    />
  );
}
