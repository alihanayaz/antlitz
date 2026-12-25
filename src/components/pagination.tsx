import * as React from "react";
import { cn } from "@/lib";

export type PaginationProps = Omit<
  React.HTMLAttributes<HTMLElement>,
  "children"
> & {
  children: React.ReactNode;
  label?: string;
  ref?: React.Ref<HTMLElement>;
};

export function Pagination({
  children,
  label = "Pagination",
  ref,
  className,
  ...props
}: PaginationProps) {
  const items = React.Children.toArray(children);

  return (
    <nav
      ref={ref}
      aria-label={label}
      className={cn(
        "text-foreground-muted text-sm",
        "[&_li>*]:inline-flex [&_li>*]:min-w-9 [&_li>*]:items-center [&_li>*]:justify-center [&_li>*]:rounded-(--radius) [&_li>*]:border [&_li>*]:border-transparent [&_li>*]:px-2 [&_li>*]:py-1.5 [&_li>*]:transition-colors",
        "[&_li>a:hover]:bg-muted [&_li>button:hover]:bg-muted",
        "[&_[aria-current]]:border-border [&_[aria-current]]:text-foreground [&_[aria-current]]:font-medium",
        "[&_[aria-current]]:forced-color-adjust-none forced-colors:[&_[aria-current]]:bg-[Highlight]! forced-colors:[&_[aria-current]]:text-[HighlightText]!",
        "[&_[aria-disabled=true]]:pointer-events-none [&_[aria-disabled=true]]:opacity-50",
        className,
      )}
      {...props}
    >
      <ul className="flex flex-wrap items-center gap-1">
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </nav>
  );
}
