import type * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib";
import { fieldBase, radius } from "./variants";

const inputVariants = cva(
  [
    ...fieldBase,
    "placeholder:text-foreground-subtle",
    "disabled:opacity-50",
    "file:text-foreground file:me-3 file:border-0 file:bg-transparent file:text-sm file:font-medium",
    "[&::-webkit-search-cancel-button]:appearance-none",
    "[&::-webkit-color-swatch-wrapper]:p-0",
  ],
  {
    variants: {
      variant: {
        outline: "border-input",
        soft: "bg-muted",
        plain: "bg-transparent",
      },
      size: {
        sm: "px-2.5 py-0.5 md:py-1 [&[type=color]]:h-7.5",
        md: "px-3 py-1.5 md:py-2 [&[type=color]]:h-9.5",
        lg: "px-3.5 py-2.5 md:py-3 [&[type=color]]:h-11.5",
      },
      radius,
    },
    defaultVariants: {
      variant: "outline",
      size: "md",
      radius: "none",
    },
  },
);

const slotVariants = cva(
  [
    "text-foreground-subtle pointer-events-none absolute inset-y-0 flex items-center text-base md:text-sm",
    "has-[button]:px-1 [&_:is(a,button)]:pointer-events-auto",
    "group-has-[input:disabled]/input:opacity-50",
  ],
  {
    variants: {
      side: { start: "start-0", end: "end-0" },
      size: { sm: "px-2.5", md: "px-3", lg: "px-3.5" },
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
  VariantProps<typeof inputVariants> & {
    start?: React.ReactNode;
    end?: React.ReactNode;
    ref?: React.Ref<HTMLInputElement>;
  };

export function Input({
  variant,
  size,
  radius,
  start,
  end,
  ref,
  className,
  ...props
}: InputProps) {
  const input = (
    <input
      ref={ref}
      className={cn(
        inputVariants({ variant, size, radius }),
        start && room.start[size ?? "md"],
        end && room.end[size ?? "md"],
        className,
      )}
      {...props}
    />
  );

  if (start === undefined && end === undefined) return input;

  return (
    <span className="group/input inline-flex w-full">
      <InputSlot side="start" size={size}>
        {start}
      </InputSlot>
      {input}
      <InputSlot side="end" size={size}>
        {end}
      </InputSlot>
    </span>
  );
}

function InputSlot({
  side,
  size,
  children,
}: VariantProps<typeof slotVariants> & { children: React.ReactNode }) {
  return (
    <span className="relative">
      <span className={slotVariants({ side, size })}>{children}</span>
    </span>
  );
}
