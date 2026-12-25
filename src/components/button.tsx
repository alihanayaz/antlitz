import type * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot, Slottable } from "@radix-ui/react-slot";
import { cn } from "@/lib";
import { Spinner } from "./spinner";
import { radius } from "./variants";

const buttonVariants = cva(
  [
    "inline-flex items-center justify-center gap-2 border border-transparent text-sm font-medium whitespace-nowrap select-none",
    "transition-colors",
    "disabled:pointer-events-none disabled:opacity-50",
    "aria-disabled:pointer-events-none aria-disabled:opacity-50",
    "aria-pressed:border-transparent aria-pressed:bg-primary aria-pressed:text-primary-foreground aria-pressed:hover:bg-primary-hover",
    "aria-pressed:forced-color-adjust-none forced-colors:aria-pressed:bg-[Highlight]! forced-colors:aria-pressed:text-[HighlightText]!",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        solid: "bg-primary text-primary-foreground hover:bg-primary-hover",
        soft: "bg-muted hover:bg-muted-hover",
        outline: "border-border hover:bg-muted",
        ghost: "hover:bg-muted bg-transparent",
        danger: "bg-danger text-danger-foreground hover:bg-danger-hover",
        "danger-soft":
          "bg-danger-soft text-danger-soft-foreground hover:bg-danger-soft-hover",
        link: "link",
        plain: "bg-transparent",
      },
      size: {
        xs: "px-2 py-0.5",
        sm: "px-3 py-1",
        md: "px-4 py-2",
        lg: "px-6 py-3",
        "icon-sm": "size-7.5 shrink-0",
        icon: "size-9.5 shrink-0",
        "icon-lg": "size-11.5 shrink-0",
      },
      radius,
      tone: {
        base: "text-foreground",
        muted: "text-foreground-muted hover:text-foreground",
        subtle: "text-foreground-subtle hover:text-foreground",
      },
    },
    defaultVariants: {
      variant: "solid",
      size: "md",
      radius: "base",
      tone: "base",
    },
    compoundVariants: [
      {
        variant: "solid",
        className: "text-primary-foreground hover:text-primary-foreground",
      },
      {
        variant: "danger",
        className: "text-danger-foreground hover:text-danger-foreground",
      },
      {
        variant: "danger-soft",
        className:
          "text-danger-soft-foreground hover:text-danger-soft-foreground",
      },
    ],
  },
);

type ButtonTone = VariantProps<typeof buttonVariants>["tone"];

type ButtonToneProps =
  | { variant?: "solid" | "danger" | "danger-soft"; tone?: never }
  | {
      variant: "soft" | "outline" | "ghost" | "link" | "plain";
      tone?: ButtonTone;
    };

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  Omit<VariantProps<typeof buttonVariants>, "variant" | "tone"> &
  ButtonToneProps & {
    asChild?: boolean;
    loading?: boolean;
    command?:
      | "show-modal"
      | "close"
      | "request-close"
      | "show-popover"
      | "hide-popover"
      | "toggle-popover"
      | `--${string}`;
    commandFor?: string;
    ref?: React.Ref<HTMLButtonElement>;
  };

export function Button({
  asChild = false,
  loading = false,
  variant,
  size,
  tone,
  radius,
  type,
  disabled,
  command,
  commandFor,
  ref,
  className,
  children,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  const isDisabled = disabled || loading;
  const invoker = { command, commandfor: commandFor };

  return (
    <Comp
      ref={ref}
      type={asChild ? type : (type ?? "button")}
      disabled={asChild ? undefined : isDisabled}
      aria-disabled={isDisabled || undefined}
      aria-busy={loading || undefined}
      data-loading={loading || undefined}
      className={cn(buttonVariants({ variant, size, radius, tone }), className)}
      {...invoker}
      {...props}
    >
      {loading && <Spinner size={16} role={undefined} aria-label={undefined} />}
      <Slottable>{children}</Slottable>
    </Comp>
  );
}
