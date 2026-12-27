import type * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib";
import { radius, tone } from "./variants";

const alertVariants = cva(
  [
    "relative flex w-full items-start border border-transparent text-sm leading-relaxed wrap-anywhere",
    "[&>svg]:h-[1lh]",
    "sentence:block sentence:[&>svg]:absolute",
    "[&_svg]:shrink-0",
  ],
  {
    variants: {
      tone,
      variant: {
        solid: "bg-(--solid) text-(--solid-foreground) solid-surface",
        soft: "bg-muted",
        outline: "border-border",
        danger: "bg-danger-soft text-danger-soft-foreground",
        success: "bg-success-soft text-success-soft-foreground",
        warning: "bg-warning-soft text-warning-soft-foreground",
        info: "bg-info-soft text-info-soft-foreground",
        plain: "bg-transparent",
      },
      size: {
        sm: "gap-2 p-3 sentence:has-[>svg]:ps-9 [&>svg]:start-3",
        md: "gap-3 p-4 sentence:has-[>svg]:ps-11 [&>svg]:start-4",
        lg: "gap-4 p-5 sentence:has-[>svg]:ps-13 [&>svg]:start-5",
      },
      radius,
    },
    defaultVariants: {
      tone: "base",
      variant: "soft",
      size: "md",
      radius: "base",
    },
  },
);

const liveRoles = {
  off: undefined,
  polite: "status",
  assertive: "alert",
};

type AlertTone = VariantProps<typeof alertVariants>["tone"];

type AlertToneProps =
  | { variant?: "soft" | "outline" | "plain"; tone?: AlertTone }
  | {
      variant: "solid" | "danger" | "success" | "warning" | "info";
      tone?: never;
    };

export type AlertProps = React.HTMLAttributes<HTMLDivElement> &
  Omit<VariantProps<typeof alertVariants>, "variant" | "tone"> &
  AlertToneProps & {
    asChild?: boolean;
    live?: "off" | "polite" | "assertive";
    ref?: React.Ref<HTMLDivElement>;
  };

export function Alert({
  asChild = false,
  live = "off",
  variant,
  size,
  radius,
  tone,
  role,
  ref,
  className,
  ...props
}: AlertProps) {
  const Comp = asChild ? Slot : "div";

  return (
    <Comp
      ref={ref}
      role={role ?? liveRoles[live]}
      className={cn(alertVariants({ variant, size, radius, tone }), className)}
      {...props}
    />
  );
}
