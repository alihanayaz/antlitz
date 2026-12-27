import { cva } from "class-variance-authority";
import { cn } from "@/lib";

export const radius = {
  base: "rounded-(--radius)",
  none: "rounded-none",
  sm: "rounded-sm",
  md: "rounded-md",
  lg: "rounded-lg",
  full: "rounded-full",
};

export const tone = {
  base: "text-foreground",
  muted: "text-foreground-muted",
  subtle: "text-foreground-subtle",
};

export const fieldVariants = cva(
  [
    "w-full min-w-0 border border-transparent text-base md:text-sm",
    "transition-colors",
  ],
  {
    variants: {
      variant: {
        soft: "bg-muted",
        outline: "border-input",
        plain: "bg-transparent",
      },
      radius,
    },
    defaultVariants: {
      variant: "outline",
      radius: "base",
    },
  },
);

export const fieldStates = cn(
  "disabled:cursor-not-allowed disabled:opacity-50",
  "aria-invalid:border-danger aria-invalid:outline-danger",
  "user-invalid:border-danger user-invalid:outline-danger",
);

export const fieldBox = cn(
  "inline-flex",
  "has-[>:disabled]:opacity-50",
  "has-[>:focus-visible]:outline-2 has-[>:focus-visible]:outline-offset-2 has-[>:focus-visible]:outline-ring",
  "has-[>[aria-invalid=true]]:border-danger has-[>[aria-invalid=true]]:outline-danger",
  "has-[>:user-invalid]:border-danger has-[>:user-invalid]:outline-danger",
);

export const boxedControl =
  "w-full min-w-0 rounded-[inherit] outline-none disabled:cursor-not-allowed";
