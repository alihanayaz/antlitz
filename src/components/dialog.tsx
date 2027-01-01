import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib";
import { DialogElement } from "./dialog-client";
import { Heading } from "./heading";
import { Text } from "./text";
import { radius } from "./variants";

const dialogVariants = cva(
  [
    "m-auto w-full border border-border bg-background text-foreground",
    "not-open:hidden backdrop:bg-overlay",
    "opacity-0 backdrop:opacity-0 open:opacity-100 open:backdrop:opacity-100",
    "motion-safe:transition-[opacity,display,overlay,translate] motion-safe:transition-discrete motion-safe:starting:open:opacity-0",
    "motion-safe:backdrop:transition-opacity motion-safe:starting:open:backdrop:opacity-0",
  ],
  {
    variants: {
      size: {
        sm: "max-w-[min(var(--container-sm),calc(100%-2rem))] p-4",
        md: "max-w-[min(var(--container-md),calc(100%-2rem))] p-6",
        lg: "max-w-[min(var(--container-2xl),calc(100%-2rem))] p-8",
      },
      radius,
      side: {
        start: [
          "my-0 ms-0 me-auto h-dvh max-h-none rounded-s-none border-y-0 border-s-0",
          "motion-safe:not-open:[translate:-100%] motion-safe:starting:open:[translate:-100%]",
          "rtl:motion-safe:not-open:[translate:100%] rtl:motion-safe:starting:open:[translate:100%]",
        ],
        end: [
          "my-0 ms-auto me-0 h-dvh max-h-none rounded-e-none border-y-0 border-e-0",
          "motion-safe:not-open:[translate:100%] motion-safe:starting:open:[translate:100%]",
          "rtl:motion-safe:not-open:[translate:-100%] rtl:motion-safe:starting:open:[translate:-100%]",
        ],
        top: [
          "mx-0 mt-0 mb-auto max-w-none rounded-t-none border-x-0 border-t-0",
          "motion-safe:not-open:[translate:0_-100%] motion-safe:starting:open:[translate:0_-100%]",
        ],
        bottom: [
          "mx-0 mt-auto mb-0 max-w-none rounded-b-none border-x-0 border-b-0",
          "motion-safe:not-open:[translate:0_100%] motion-safe:starting:open:[translate:0_100%]",
        ],
      },
    },
    defaultVariants: {
      size: "md",
      radius: "base",
    },
  },
);

const bodyVariants = cva("flex flex-col", {
  variants: {
    size: {
      sm: "gap-3",
      md: "gap-4",
      lg: "gap-6",
    },
  },
  defaultVariants: { size: "md" },
});

export type DialogProps = Omit<
  React.DialogHTMLAttributes<HTMLDialogElement>,
  "title"
> &
  VariantProps<typeof dialogVariants> & {
    title?: React.ReactNode;
    description?: React.ReactNode;
    actions?: React.ReactNode;
    open?: boolean;
    closedby?: "any" | "closerequest" | "none";
    onOpenChange?: (open: boolean) => void;
    ref?: React.Ref<HTMLDialogElement>;
  };

export function Dialog({
  title,
  description,
  actions,
  size,
  side,
  radius,
  ref,
  className,
  children,
  "aria-labelledby": ariaLabelledBy,
  "aria-describedby": ariaDescribedBy,
  ...props
}: DialogProps) {
  const baseId = React.useId();
  const titleId = `${baseId}-title`;
  const descriptionId = `${baseId}-description`;

  const describedBy =
    [ariaDescribedBy, description ? descriptionId : undefined]
      .filter(Boolean)
      .join(" ") || undefined;

  return (
    <DialogElement
      ref={ref}
      aria-labelledby={ariaLabelledBy ?? (title ? titleId : undefined)}
      aria-describedby={describedBy}
      className={cn(dialogVariants({ size, side, radius }), className)}
      {...props}
    >
      <div className={bodyVariants({ size })}>
        {(title || description) && (
          <div className="flex flex-col gap-1">
            {title && (
              <Heading id={titleId} as="h2" size="xs">
                {title}
              </Heading>
            )}
            {description && (
              <Text id={descriptionId} size="sm" tone="muted">
                {description}
              </Text>
            )}
          </div>
        )}
        {children}
        {actions && (
          <div className="flex flex-wrap justify-end gap-2">{actions}</div>
        )}
      </div>
    </DialogElement>
  );
}
