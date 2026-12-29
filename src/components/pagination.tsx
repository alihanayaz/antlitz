import type * as React from "react";
import { cn } from "@/lib";
import { ListItems } from "./list-items";

export type PaginationProps = React.HTMLAttributes<HTMLElement> & {
  label?: string;
  ref?: React.Ref<HTMLElement>;
  children: React.ReactNode;
};

export function Pagination({
  label = "Pagination",
  ref,
  className,
  children,
  ...props
}: PaginationProps) {
  return (
    <nav
      ref={ref}
      aria-label={label}
      className={cn(
        "text-sm text-foreground-muted",
        "[:where(&_li>*)]:inline-flex [:where(&_li>*)]:min-w-9 [:where(&_li>*)]:items-center [:where(&_li>*)]:justify-center [:where(&_li>*)]:rounded-(--radius) [:where(&_li>*)]:border [:where(&_li>*)]:px-2 [:where(&_li>*)]:py-1.5 [:where(&_li>*)]:transition-colors [:where(&_li>:not([aria-current]))]:border-transparent",
        "[:where(&_li>a:hover)]:bg-muted [:where(&_li>button:hover)]:bg-muted",
        "[:where(&_[aria-current])]:border-border [:where(&_[aria-current])]:font-medium [:where(&_[aria-current])]:text-foreground",
        "[&_[aria-current]]:forced-color-adjust-none forced-colors:[&_[aria-current]]:bg-[Highlight]! forced-colors:[&_[aria-current]]:text-[HighlightText]!",
        "[&_[aria-disabled=true]]:pointer-events-none [&_[aria-disabled=true]]:opacity-50",
        className,
      )}
      {...props}
    >
      <ul className="flex flex-wrap items-center gap-1">
        <ListItems>{children}</ListItems>
      </ul>
    </nav>
  );
}
