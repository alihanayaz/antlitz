import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib";
import { radius } from "./variants";

const listVariants = cva(
  [
    "divide-border divide-y overflow-hidden",
    "[:where(&>li>a)]:block [:where(&>li>a)]:transition-colors",
    "[:where(&>li>a:hover)]:bg-muted [:where(&>li>a)]:focus-visible:-outline-offset-2",
  ],
  {
    variants: {
      variant: {
        outline: "border-border border",
        plain: "",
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

export type ListProps = Omit<React.HTMLAttributes<HTMLElement>, "children"> &
  VariantProps<typeof listVariants> & {
    children: React.ReactNode;
    as?: "ul" | "ol";
    ref?: React.Ref<HTMLElement>;
  };

export function List({
  children,
  as = "ul",
  variant,
  size,
  radius,
  ref,
  className,
  ...props
}: ListProps) {
  const Comp = as as React.ElementType;
  const items = React.Children.toArray(children);

  return (
    <Comp
      ref={ref}
      role="list"
      className={cn(listVariants({ variant, size, radius }), className)}
      {...props}
    >
      {items.map((item, index) => (
        <li key={React.isValidElement(item) ? item.key : index}>{item}</li>
      ))}
    </Comp>
  );
}
