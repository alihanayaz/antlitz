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

export const fieldVariant = {
  soft: "bg-muted",
  outline: "border-input",
  plain: "bg-transparent",
};

export const fieldBase = cn(
  "w-full min-w-0 border border-transparent text-base md:text-sm",
  "transition-colors",
  "disabled:cursor-not-allowed",
  "aria-invalid:border-danger aria-invalid:outline-danger",
  "user-invalid:border-danger user-invalid:outline-danger",
);
