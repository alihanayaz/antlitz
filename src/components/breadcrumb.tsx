import * as React from "react";
import { cn } from "@/lib";
import { Icon } from "./icon";

export type BreadcrumbProps = React.HTMLAttributes<HTMLElement> & {
  separator?: React.ReactNode;
  label?: string;
  ref?: React.Ref<HTMLElement>;
  children: React.ReactNode;
};

export function Breadcrumb({
  separator,
  label = "Breadcrumb",
  ref,
  className,
  children,
  ...props
}: BreadcrumbProps) {
  const items = React.Children.toArray(children);
  const current = items.pop();

  return (
    <nav
      ref={ref}
      aria-label={label}
      className={cn(
        "min-w-0 text-sm text-foreground-muted",
        "[&_li>a]:py-0.75 [&_li>a]:transition-colors",
        "[&_li>a:hover]:text-foreground",
        "[&_[aria-current]]:font-medium [&_[aria-current]]:text-foreground",
        className,
      )}
      {...props}
    >
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, index) => (
          <li key={index} className="flex items-center gap-2">
            {item}
            <span aria-hidden="true" className="text-foreground-subtle">
              {separator ?? (
                <Icon size={14}>
                  <path d="m9 18 6-6-6-6" />
                </Icon>
              )}
            </span>
          </li>
        ))}
        {current !== undefined && (
          <li className="min-w-16 grow basis-0 truncate">
            {markCurrent(current)}
          </li>
        )}
      </ol>
    </nav>
  );
}

function markCurrent(item: React.ReactNode) {
  return React.isValidElement(item) ? (
    React.cloneElement(item, { "aria-current": "page" } as never)
  ) : (
    <span aria-current="page">{item}</span>
  );
}
