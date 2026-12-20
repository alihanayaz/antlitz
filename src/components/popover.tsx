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
        left: "supports-[position-area:bottom]:mr-1 supports-[position-area:bottom]:[position-try-fallbacks:flip-inline,flip-block,flip-block_flip-inline]",
        right:
          "supports-[position-area:bottom]:ml-1 supports-[position-area:bottom]:[position-try-fallbacks:flip-inline,flip-block,flip-block_flip-inline]",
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
        side: "left",
        align: "start",
        className:
          "supports-[position-area:bottom]:[position-area:left_span-self-y-end]",
      },
      {
        side: "left",
        align: "center",
        className: "supports-[position-area:bottom]:[position-area:left]",
      },
      {
        side: "left",
        align: "end",
        className:
          "supports-[position-area:bottom]:[position-area:left_span-self-y-start]",
      },
      {
        side: "right",
        align: "start",
        className:
          "supports-[position-area:bottom]:[position-area:right_span-self-y-end]",
      },
      {
        side: "right",
        align: "center",
        className: "supports-[position-area:bottom]:[position-area:right]",
      },
      {
        side: "right",
        align: "end",
        className:
          "supports-[position-area:bottom]:[position-area:right_span-self-y-start]",
      },
    ],
    defaultVariants: {
      variant: "outline",
      size: "md",
      side: "bottom",
      align: "start",
      radius: "none",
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
