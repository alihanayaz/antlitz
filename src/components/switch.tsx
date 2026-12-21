import type * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib";
import { toggleBase, toggleWrapper, type ToggleInputProps } from "./toggle";
import { radius } from "./variants";

const switchVariants = cva(
  [
    ...toggleBase,
    "bg-muted",
    "checked:bg-primary",
    "aria-invalid:checked:bg-danger user-invalid:checked:bg-danger",
    "forced-colors:checked:bg-[Highlight]!",
  ],
  {
    variants: {
      size: {
        sm: "h-4 w-7",
        md: "h-5 w-9",
        lg: "h-6 w-11",
      },
      radius,
    },
    defaultVariants: {
      size: "md",
      radius: "full",
    },
  },
);

const thumbVariants = cva(
  [
    "pointer-events-none absolute start-0.5 top-0.5",
    "bg-foreground-muted peer-checked:bg-primary-foreground",
    "peer-aria-invalid:peer-checked:bg-danger-foreground peer-user-invalid:peer-checked:bg-danger-foreground",
    "forced-colors:bg-[CanvasText] forced-colors:peer-checked:bg-[HighlightText]!",
    "transition-[background-color,translate]",
  ],
  {
    variants: {
      size: {
        sm: "size-3 peer-checked:translate-x-3 rtl:peer-checked:-translate-x-3",
        md: "size-4 peer-checked:translate-x-4 rtl:peer-checked:-translate-x-4",
        lg: "size-5 peer-checked:translate-x-5 rtl:peer-checked:-translate-x-5",
      },
      radius,
    },
    defaultVariants: {
      size: "md",
      radius: "full",
    },
  },
);

export type SwitchProps = ToggleInputProps &
  VariantProps<typeof switchVariants> & {
    ref?: React.Ref<HTMLInputElement>;
  };

export function Switch({
  size,
  radius,
  ref,
  className,
  ...props
}: SwitchProps) {
  return (
    <span className={toggleWrapper}>
      <input
        ref={ref}
        type="checkbox"
        role="switch"
        className={cn(switchVariants({ size, radius }), className)}
        {...props}
      />
      <span className={thumbVariants({ size, radius })} />
    </span>
  );
}
