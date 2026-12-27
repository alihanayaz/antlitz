import type * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib";
import { radius } from "./variants";

const tableVariants = cva(
  [
    "relative w-full overflow-x-auto text-sm",
    "[:where(&_caption)]:text-start [:where(&_caption)]:text-foreground-subtle",
    "[:where(&_th)]:text-start [:where(&_th,&_tfoot)]:font-medium",
    "[:where(&_td,&_th)]:border-b [:where(&_td,&_th)]:border-border",
    "[&_:last-child>tr:last-child>*]:border-b-0",
  ],
  {
    variants: {
      variant: {
        outline: "border border-border [:where(&_thead)]:bg-muted-subtle",
        plain: "[:where(&_thead)]:bg-muted-subtle",
        flush:
          "[&_:is(td,th):first-child]:ps-0 [&_:is(td,th):last-child]:pe-0 [&_caption]:px-0",
      },
      size: {
        sm: "[:where(&_caption)]:py-2 [:where(&_caption,&_td,&_th)]:px-2 [:where(&_td,&_th)]:py-1.5",
        md: "[:where(&_caption)]:py-2 [:where(&_caption,&_td,&_th)]:px-3 [:where(&_td,&_th)]:py-2",
        lg: "[:where(&_caption)]:py-3 [:where(&_caption,&_td,&_th)]:px-4 [:where(&_td,&_th)]:py-3",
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

export type TableProps = React.TableHTMLAttributes<HTMLTableElement> &
  VariantProps<typeof tableVariants> & {
    ref?: React.Ref<HTMLTableElement>;
  };

export function Table({
  variant,
  size,
  radius,
  ref,
  className,
  ...props
}: TableProps) {
  return (
    <div className={cn(tableVariants({ variant, size, radius }), className)}>
      <table ref={ref} className="table w-full border-collapse" {...props} />
    </div>
  );
}
