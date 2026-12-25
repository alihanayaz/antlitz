import type * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib";
import { radius } from "./variants";

const skipLinkVariants = cva(
  [
    "bg-background text-foreground border-border fixed start-4 top-4 z-50 border px-3 py-2 text-sm font-medium",
    "not-focus:sr-only",
  ],
  {
    variants: { radius },
    defaultVariants: { radius: "base" },
  },
);

export type SkipLinkProps = React.AnchorHTMLAttributes<HTMLAnchorElement> &
  VariantProps<typeof skipLinkVariants> & {
    ref?: React.Ref<HTMLAnchorElement>;
  };

export function SkipLink({
  href = "#main",
  children = "Skip to content",
  radius,
  ref,
  className,
  ...props
}: SkipLinkProps) {
  return (
    <a
      ref={ref}
      href={href}
      className={cn(skipLinkVariants({ radius }), className)}
      {...props}
    >
      {children}
    </a>
  );
}
