import type * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib";

const sliderVariants = cva(
  [
    "slider-fill text-primary aria-invalid:text-danger w-full cursor-pointer appearance-none bg-transparent",
    "disabled:cursor-not-allowed disabled:opacity-50",
    "[&::-webkit-slider-runnable-track]:bg-muted [&::-moz-range-track]:bg-muted",
    "[&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:bg-current",
    "[&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-current",
    "forced-color-adjust-none forced-colors:text-[Highlight]!",
    "forced-colors:[&::-webkit-slider-runnable-track]:bg-[GrayText] forced-colors:[&::-moz-range-track]:bg-[GrayText]",
  ],
  {
    variants: {
      size: {
        sm: "h-3.5 [&::-webkit-slider-runnable-track]:h-1 [&::-moz-range-track,&::-moz-range-progress]:h-1 [&::-webkit-slider-thumb]:size-3.5 [&::-moz-range-thumb]:size-3.5 [&::-webkit-slider-thumb]:-mt-[5px]",
        md: "h-4 [&::-webkit-slider-runnable-track]:h-1.5 [&::-moz-range-track,&::-moz-range-progress]:h-1.5 [&::-webkit-slider-thumb]:size-4 [&::-moz-range-thumb]:size-4 [&::-webkit-slider-thumb]:-mt-[5px]",
        lg: "h-5 [&::-webkit-slider-runnable-track]:h-2 [&::-moz-range-track,&::-moz-range-progress]:h-2 [&::-webkit-slider-thumb]:size-5 [&::-moz-range-thumb]:size-5 [&::-webkit-slider-thumb]:-mt-[6px]",
      },
      radius: {
        base: "[&::-webkit-slider-runnable-track,&::-webkit-slider-thumb]:rounded-(--radius) [&::-moz-range-track,&::-moz-range-progress,&::-moz-range-thumb]:rounded-(--radius)",
        none: "[&::-webkit-slider-runnable-track,&::-webkit-slider-thumb]:rounded-none [&::-moz-range-track,&::-moz-range-progress,&::-moz-range-thumb]:rounded-none",
        sm: "[&::-webkit-slider-runnable-track,&::-webkit-slider-thumb]:rounded-sm [&::-moz-range-track,&::-moz-range-progress,&::-moz-range-thumb]:rounded-sm",
        md: "[&::-webkit-slider-runnable-track,&::-webkit-slider-thumb]:rounded-md [&::-moz-range-track,&::-moz-range-progress,&::-moz-range-thumb]:rounded-md",
        lg: "[&::-webkit-slider-runnable-track,&::-webkit-slider-thumb]:rounded-lg [&::-moz-range-track,&::-moz-range-progress,&::-moz-range-thumb]:rounded-lg",
        full: "[&::-webkit-slider-runnable-track,&::-webkit-slider-thumb]:rounded-full [&::-moz-range-track,&::-moz-range-progress,&::-moz-range-thumb]:rounded-full",
      },
    },
    defaultVariants: {
      size: "md",
      radius: "base",
    },
  },
);

export type SliderProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "size" | "type"
> &
  VariantProps<typeof sliderVariants> & {
    ref?: React.Ref<HTMLInputElement>;
  };

export function Slider({
  size,
  radius,
  ref,
  className,
  ...props
}: SliderProps) {
  return (
    <input
      ref={ref}
      type="range"
      className={cn(sliderVariants({ size, radius }), className)}
      {...props}
    />
  );
}
