import type * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib";
import { boxedControl, fieldBox, fieldStates, fieldVariants } from "./variants";

const inputVariants = cva(
  [
    "placeholder:text-foreground-subtle",
    "file:me-3 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground",
    "[&::-webkit-search-cancel-button]:appearance-none",
    "[&::-webkit-color-swatch-wrapper]:p-0",
    "[&::-webkit-calendar-picker-indicator]:h-[1em]",
  ],
  {
    variants: {
      size: {
        sm: "px-2.5 py-0.5 md:py-1 [&[type=color]]:h-7.5",
        md: "px-3 py-1.5 md:py-2 [&[type=color]]:h-9.5",
        lg: "px-3.5 py-2.5 md:py-3 [&[type=color]]:h-11.5",
      },
    },
    defaultVariants: { size: "md" },
  },
);

const slotVariants = cva(
  [
    "pointer-events-none absolute inset-y-0 flex items-center text-foreground-subtle",
    "has-[button]:px-1 [&_:is(a,button)]:pointer-events-auto",
  ],
  {
    variants: {
      size: { sm: "px-2.5", md: "px-3", lg: "px-3.5" },
      side: { start: "start-0", end: "end-0" },
    },
    defaultVariants: { size: "md" },
  },
);

const room = {
  start: { sm: "ps-8", md: "ps-9", lg: "ps-9.5" },
  end: { sm: "pe-8", md: "pe-9", lg: "pe-9.5" },
};

export type InputProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "size"
> &
  VariantProps<typeof fieldVariants> &
  VariantProps<typeof inputVariants> & {
    start?: React.ReactNode;
    end?: React.ReactNode;
    ref?: React.Ref<HTMLInputElement>;
  };

export function Input({
  start,
  end,
  variant,
  size,
  radius,
  ref,
  className,
  ...props
}: InputProps) {
  if (start === undefined && end === undefined) {
    return (
      <input
        ref={ref}
        className={cn(
          fieldVariants({ variant, radius }),
          fieldStates,
          inputVariants({ size }),
          className,
        )}
        {...props}
      />
    );
  }

  return (
    <span
      className={cn(fieldVariants({ variant, radius }), fieldBox, className)}
    >
      <InputSlot size={size} side="start">
        {start}
      </InputSlot>
      <input
        ref={ref}
        className={cn(
          boxedControl,
          inputVariants({ size }),
          start && room.start[size ?? "md"],
          end && room.end[size ?? "md"],
        )}
        {...props}
      />
      <InputSlot size={size} side="end">
        {end}
      </InputSlot>
    </span>
  );
}

function InputSlot({
  size,
  side,
  children,
}: VariantProps<typeof slotVariants> & { children: React.ReactNode }) {
  return (
    <span className="relative">
      <span className={slotVariants({ size, side })}>{children}</span>
    </span>
  );
}
