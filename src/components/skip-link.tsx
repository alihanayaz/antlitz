import type * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib";
import { radius } from "./variants";

const skipLinkVariants = cva(
  [
    "fixed start-4 top-4 z-50 border border-border bg-background px-3 py-2 text-sm font-medium text-foreground",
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
  radius,
  ref,
  className,
  children = "Skip to content",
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
