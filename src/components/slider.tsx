import type * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib";

const sliderVariants = cva(
  [
    "w-full slider-fill cursor-pointer appearance-none bg-transparent text-primary aria-invalid:text-danger",
    "disabled:cursor-not-allowed disabled:opacity-50",
    "[&::-moz-range-track]:bg-muted [&::-webkit-slider-runnable-track]:bg-muted",
    "[&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:bg-current",
    "[&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-current",
    "forced-color-adjust-none forced-colors:text-[Highlight]!",
    "forced-colors:[&::-moz-range-track]:bg-[GrayText] forced-colors:[&::-webkit-slider-runnable-track]:bg-[GrayText]",
  ],
  {
    variants: {
      size: {
        sm: "h-3.5 [&::-moz-range-thumb]:size-3.5 [&::-moz-range-track,&::-moz-range-progress]:h-1 [&::-webkit-slider-runnable-track]:h-1 [&::-webkit-slider-thumb]:-mt-[5px] [&::-webkit-slider-thumb]:size-3.5",
        md: "h-4 [&::-moz-range-thumb]:size-4 [&::-moz-range-track,&::-moz-range-progress]:h-1.5 [&::-webkit-slider-runnable-track]:h-1.5 [&::-webkit-slider-thumb]:-mt-[5px] [&::-webkit-slider-thumb]:size-4",
        lg: "h-5 [&::-moz-range-thumb]:size-5 [&::-moz-range-track,&::-moz-range-progress]:h-2 [&::-webkit-slider-runnable-track]:h-2 [&::-webkit-slider-thumb]:-mt-[6px] [&::-webkit-slider-thumb]:size-5",
      },
      radius: {
        base: "[&::-moz-range-track,&::-moz-range-progress,&::-moz-range-thumb]:rounded-(--radius) [&::-webkit-slider-runnable-track,&::-webkit-slider-thumb]:rounded-(--radius)",
        none: "[&::-moz-range-track,&::-moz-range-progress,&::-moz-range-thumb]:rounded-none [&::-webkit-slider-runnable-track,&::-webkit-slider-thumb]:rounded-none",
        sm: "[&::-moz-range-track,&::-moz-range-progress,&::-moz-range-thumb]:rounded-sm [&::-webkit-slider-runnable-track,&::-webkit-slider-thumb]:rounded-sm",
        md: "[&::-moz-range-track,&::-moz-range-progress,&::-moz-range-thumb]:rounded-md [&::-webkit-slider-runnable-track,&::-webkit-slider-thumb]:rounded-md",
        lg: "[&::-moz-range-track,&::-moz-range-progress,&::-moz-range-thumb]:rounded-lg [&::-webkit-slider-runnable-track,&::-webkit-slider-thumb]:rounded-lg",
        full: "[&::-moz-range-track,&::-moz-range-progress,&::-moz-range-thumb]:rounded-full [&::-webkit-slider-runnable-track,&::-webkit-slider-thumb]:rounded-full",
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
