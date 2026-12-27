import type * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib";
import { Icon } from "./icon";
import { radius } from "./variants";

const disclosureVariants = cva(
  [
    "group/disclosure overflow-hidden [interpolate-size:allow-keywords]",
    "transition-colors",
    "not-open:details-content:h-0 not-open:details-content:opacity-0",
    "motion-safe:not-open:details-content:transition-[height,opacity,content-visibility] motion-safe:not-open:details-content:transition-discrete",
    "motion-safe:open:[&:is(:hover,:focus-within)]:details-content:transition-[height,opacity]",
  ],
  {
    variants: {
      variant: {
        soft: "bg-muted",
        outline: "border border-border",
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

const summaryVariants = cva(
  [
    "flex cursor-pointer list-none items-center justify-between font-medium select-none",
    "[&::-webkit-details-marker]:hidden",
    "focus-visible:-outline-offset-2",
  ],
  {
    variants: {
      size: {
        sm: "gap-2 p-3",
        md: "gap-3 p-4",
        lg: "gap-4 p-5",
      },
    },
    defaultVariants: { size: "md" },
  },
);

const contentVariants = cva("", {
  variants: {
    size: {
      sm: "px-3 pb-3",
      md: "px-4 pb-4",
      lg: "px-5 pb-5",
    },
  },
  defaultVariants: { size: "md" },
});

export type DisclosureProps = React.DetailsHTMLAttributes<HTMLDetailsElement> &
  VariantProps<typeof disclosureVariants> &
  VariantProps<typeof summaryVariants> & {
    summary: React.ReactNode;
    ref?: React.Ref<HTMLDetailsElement>;
  };

export function Disclosure({
  summary,
  variant,
  size,
  radius,
  ref,
  className,
  children,
  ...props
}: DisclosureProps) {
  return (
    <details
      ref={ref}
      className={cn(disclosureVariants({ variant, radius }), className)}
      {...props}
    >
      <summary className={summaryVariants({ size })}>
        <span className="min-w-0 flex-1">{summary}</span>
        <Icon
          size={16}
          className="group-open/disclosure:rotate-180 motion-safe:transition-transform"
        >
          <path d="m6 9 6 6 6-6" />
        </Icon>
      </summary>
      <div className={contentVariants({ size })}>{children}</div>
    </details>
  );
}
