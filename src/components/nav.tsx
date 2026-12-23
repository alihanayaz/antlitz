import * as React from "react";
import { cn } from "@/lib";

export type NavProps = Omit<React.HTMLAttributes<HTMLElement>, "children"> & {
  children: React.ReactNode;
  orientation?: "horizontal" | "vertical";
  ref?: React.Ref<HTMLElement>;
};

export function Nav({
  children,
  orientation = "horizontal",
  ref,
  className,
  ...props
}: NavProps) {
  const items = React.Children.toArray(children);

  return (
    <nav
      ref={ref}
      className={cn(
        "text-foreground-muted text-sm",
        "[&_li>a]:flex [&_li>a]:items-center [&_li>a]:gap-2 [&_li>a]:py-0.75 [&_li>a]:transition-colors",
        "[&_li>a:hover]:text-foreground",
        "[&_[aria-current]]:text-foreground [&_[aria-current]]:font-medium",
        "[&_[aria-current]]:forced-color-adjust-none forced-colors:[&_[aria-current]]:bg-[Highlight]! forced-colors:[&_[aria-current]]:text-[HighlightText]!",
        className,
      )}
      {...props}
    >
      <ul
        className={cn(orientation === "horizontal" && "flex flex-wrap gap-x-4")}
      >
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </nav>
  );
}
