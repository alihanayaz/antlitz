import type * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib";
import type { ToggleInputProps } from "./toggle";
import { radius } from "./variants";

const segmentedControlVariants = cva(
  "inline-flex w-fit shrink-0 flex-wrap gap-0.75 bg-muted p-0.75 text-sm",
  {
    variants: {
      size: {
        sm: "[&>label]:px-2.5 [&>label]:py-0.5",
        md: "[&>label]:px-3 [&>label]:py-1.5",
        lg: "[&>label]:px-4 [&>label]:py-2.5",
      },
      radius,
    },
    defaultVariants: {
      size: "md",
      radius: "base",
    },
  },
);

const item = cn(
  "inline-flex cursor-pointer items-center justify-center gap-2 rounded-[inherit] font-medium whitespace-nowrap text-foreground-muted select-none",
  "transition-colors",
  "hover:text-foreground has-checked:bg-background has-checked:text-foreground",
  "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring",
  "has-checked:forced-color-adjust-none forced-colors:has-checked:bg-[Highlight]! forced-colors:has-checked:text-[HighlightText]!",
  "has-disabled:pointer-events-none has-disabled:opacity-50",
  "[&_svg]:pointer-events-none [&_svg]:shrink-0",
);

export type SegmentedControlProps = React.HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof segmentedControlVariants> & {
    ref?: React.Ref<HTMLDivElement>;
  };

export function SegmentedControl({
  size,
  radius,
  ref,
  className,
  ...props
}: SegmentedControlProps) {
  return (
    <div
      ref={ref}
      role="radiogroup"
      className={cn(segmentedControlVariants({ size, radius }), className)}
      {...props}
    />
  );
}

export type SegmentedControlItemProps = ToggleInputProps & {
  ref?: React.Ref<HTMLInputElement>;
};

export function SegmentedControlItem({
  children,
  className,
  ref,
  ...props
}: SegmentedControlItemProps) {
  return (
    <label className={cn(item, className)}>
      <input ref={ref} type="radio" className="sr-only" {...props} />
      {children}
    </label>
  );
}
