import type * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib";
import { CheckboxElement } from "./checkbox-client";
import { Icon } from "./icon";
import { toggleBase, toggleWrapper, type ToggleInputProps } from "./toggle";
import { radius } from "./variants";

const checkboxVariants = cva(
  [
    toggleBase,
    "checked:bg-primary",
    "indeterminate:border-primary indeterminate:bg-primary",
    "aria-invalid:checked:bg-danger aria-invalid:indeterminate:bg-danger",
    "user-invalid:checked:bg-danger user-invalid:indeterminate:bg-danger",
  ],
  {
    variants: {
      size: {
        sm: "size-3.5",
        md: "size-4",
        lg: "size-5",
      },
      radius: { ...radius, base: "rounded-[min(var(--radius),25%)]" },
    },
    defaultVariants: {
      size: "md",
      radius: "base",
    },
  },
);

const indicator = cn(
  "text-primary-foreground peer-user-invalid:text-danger-foreground peer-aria-invalid:text-danger-foreground",
  "pointer-events-none absolute inset-0 m-auto size-[65%]",
  "opacity-0 transition-opacity",
);

export type CheckboxProps = ToggleInputProps &
  VariantProps<typeof checkboxVariants> & {
    indeterminate?: boolean;
    ref?: React.Ref<HTMLInputElement>;
  };

export function Checkbox({
  size,
  radius,
  indeterminate = false,
  className,
  ...props
}: CheckboxProps) {
  return (
    <span className={toggleWrapper}>
      <CheckboxElement
        indeterminate={indeterminate}
        className={cn(checkboxVariants({ size, radius }), className)}
        {...props}
      />
      <Icon
        className={cn(
          indicator,
          "peer-checked:opacity-100 peer-indeterminate:opacity-0",
        )}
      >
        <path d="M20 6 9 17l-5-5" />
      </Icon>
      <Icon className={cn(indicator, "peer-indeterminate:opacity-100")}>
        <path d="M5 12h14" />
      </Icon>
    </span>
  );
}
