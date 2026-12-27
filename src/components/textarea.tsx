import type * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib";
import { fieldStates, fieldVariants } from "./variants";

const textareaVariants = cva(
  ["field-sizing-content", "placeholder:text-foreground-subtle"],
  {
    variants: {
      size: {
        sm: "min-h-14 px-2.5 py-0.5 md:py-1",
        md: "min-h-16 px-3 py-1.5 md:py-2",
        lg: "min-h-20 px-3.5 py-2.5 md:py-3",
      },
    },
    defaultVariants: { size: "md" },
  },
);

export type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> &
  VariantProps<typeof fieldVariants> &
  VariantProps<typeof textareaVariants> & {
    ref?: React.Ref<HTMLTextAreaElement>;
  };

export function Textarea({
  variant,
  size,
  radius,
  ref,
  className,
  ...props
}: TextareaProps) {
  return (
    <textarea
      ref={ref}
      className={cn(
        fieldVariants({ variant, radius }),
        fieldStates,
        textareaVariants({ size }),
        className,
      )}
      {...props}
    />
  );
}
