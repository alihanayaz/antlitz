import type * as React from "react";
import { cn } from "@/lib";
import { ListItems } from "./list-items";

export type NavProps = React.HTMLAttributes<HTMLElement> & {
  orientation?: "horizontal" | "vertical";
  ref?: React.Ref<HTMLElement>;
  children: React.ReactNode;
};

export function Nav({
  orientation = "horizontal",
  ref,
  className,
  children,
  ...props
}: NavProps) {
  return (
    <nav
      ref={ref}
      className={cn(
        "text-sm text-foreground-muted",
        "[&_li>a]:flex [&_li>a]:items-center [&_li>a]:gap-2 [&_li>a]:py-0.75 [&_li>a]:transition-colors",
        "[&_li>a:hover]:text-foreground",
        "[&_[aria-current]]:font-medium [&_[aria-current]]:text-foreground",
        "[&_[aria-current]]:forced-color-adjust-none forced-colors:[&_[aria-current]]:bg-[Highlight]! forced-colors:[&_[aria-current]]:text-[HighlightText]!",
        className,
      )}
      {...props}
    >
      <ul
        className={cn(
          orientation === "horizontal" && "flex flex-wrap items-center gap-x-4",
        )}
      >
        <ListItems>{children}</ListItems>
      </ul>
    </nav>
  );
}
