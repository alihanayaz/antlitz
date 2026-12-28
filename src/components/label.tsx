import type * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot, Slottable } from "@radix-ui/react-slot";
import { cn } from "@/lib";
import { tone } from "./variants";

const labelVariants = cva(
  [
    "-my-0.75 flex items-center gap-2 text-sm leading-5 font-medium select-none",
    "wrap-anywhere *:wrap-break-word",
    "sentence:block sentence:*:aria-hidden:ms-1",
    "peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
    "group-has-[[aria-describedby]:disabled]/field:cursor-not-allowed group-has-[[aria-describedby]:disabled]/field:opacity-50",
  ],
  {
    variants: { tone },
    defaultVariants: { tone: "base" },
  },
);

export type LabelProps = React.LabelHTMLAttributes<HTMLLabelElement> &
  VariantProps<typeof labelVariants> & {
    asChild?: boolean;
    required?: boolean;
    ref?: React.Ref<HTMLLabelElement>;
  };

export function Label({
  asChild = false,
  required = false,
  tone,
  ref,
  className,
  children,
  ...props
}: LabelProps) {
  const Comp = asChild ? Slot : "label";

  return (
    <Comp
      ref={ref}
      className={cn(labelVariants({ tone }), className)}
      {...props}
    >
      <Slottable>{children}</Slottable>
      {required && (
        <span
          aria-hidden="true"
          className="-ms-1 text-foreground-danger group-has-[[type=radio]:not([role=radiogroup]_*)]/field:hidden"
        >
          *
        </span>
      )}
    </Comp>
  );
}
