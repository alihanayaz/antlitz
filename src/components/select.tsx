import type * as React from "react";
import type { VariantProps } from "class-variance-authority";
import { cn } from "@/lib";
import { Icon } from "./icon";
import { chevronVariants, selectVariants } from "./select-variants";

export type SelectProps = Omit<
  React.SelectHTMLAttributes<HTMLSelectElement>,
  "size"
> &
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
    <span className="inline-flex w-full has-disabled:opacity-50">
      <select
        ref={ref}
        className={cn(selectVariants({ variant, size, radius }), className)}
        {...props}
      />
      {!props.multiple && (
        <Icon className={chevronVariants({ size })}>
          <path d="m6 9 6 6 6-6" />
        </Icon>
      )}
    </span>
  );
}
