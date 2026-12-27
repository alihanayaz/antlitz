import type * as React from "react";
import type { VariantProps } from "class-variance-authority";
import { cn } from "@/lib";
import { Icon } from "./icon";
import { chevronVariants, selectVariants } from "./select-variants";
import { fieldBox, fieldVariants } from "./variants";

export type SelectProps = Omit<
  React.SelectHTMLAttributes<HTMLSelectElement>,
  "size"
> &
  VariantProps<typeof fieldVariants> &
  VariantProps<typeof selectVariants> & {
    ref?: React.Ref<HTMLSelectElement>;
  };

export function Select({
  variant,
  size,
  radius,
  ref,
  className,
  ...props
}: SelectProps) {
  return (
    <span
      className={cn(fieldVariants({ variant, radius }), fieldBox, className)}
    >
      <select ref={ref} className={selectVariants({ size })} {...props} />
      {!props.multiple && (
        <Icon className={chevronVariants({ size })}>
          <path d="m6 9 6 6 6-6" />
        </Icon>
      )}
    </span>
  );
}
