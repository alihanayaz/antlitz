import type * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib";
import { ListItems } from "./list-items";
import { radius } from "./variants";

const listVariants = cva(
  [
    "divide-y divide-border",
    "[:where(&>li>a)]:block [:where(&>li>a)]:transition-colors",
    "[:where(&>li>a)]:focus-visible:-outline-offset-2 [:where(&>li>a:hover)]:bg-muted",
  ],
  {
    variants: {
      variant: {
        outline: "overflow-hidden border border-border",
        plain: "overflow-hidden",
        flush:
          "[&>li]:px-0 [:where(&>li)>a]:-mx-4 [:where(&>li)>a]:rounded-(--radius) [:where(&>li)>a]:px-4",
      },
      size: {
        sm: "[:where(&>li:not(:has(>a)),&>li>a)]:px-3 [:where(&>li:not(:has(>a)),&>li>a)]:py-2",
        md: "[:where(&>li:not(:has(>a)),&>li>a)]:px-4 [:where(&>li:not(:has(>a)),&>li>a)]:py-3",
        lg: "[:where(&>li:not(:has(>a)),&>li>a)]:px-5 [:where(&>li:not(:has(>a)),&>li>a)]:py-4",
      },
      radius,
    },
    defaultVariants: {
      variant: "outline",
      size: "md",
      radius: "base",
    },
  },
);

export type ListProps = React.HTMLAttributes<HTMLElement> &
  VariantProps<typeof listVariants> & {
    as?: "ul" | "ol";
    ref?: React.Ref<HTMLElement>;
    children: React.ReactNode;
  };

export function List({
  as = "ul",
  variant,
  size,
  radius,
  ref,
  className,
  children,
  ...props
}: ListProps) {
  const Comp = as as React.ElementType;

  return (
    <Comp
      ref={ref}
      role="list"
      className={cn(listVariants({ variant, size, radius }), className)}
      {...props}
    >
      <ListItems>{children}</ListItems>
    </Comp>
  );
}
