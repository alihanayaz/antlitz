"use client";

import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib";
import { radius } from "./variants";

const listVariants = cva("flex max-w-full sm:shrink-0", {
  variants: {
    variant: {
      underline: "border-border",
      soft: "w-fit gap-0.75 bg-muted p-0.75",
    },
    orientation: {
      horizontal: "flex-wrap",
      vertical: "flex-col",
    },
    radius,
  },
  compoundVariants: [
    { variant: "underline", orientation: "horizontal", className: "border-b" },
    { variant: "underline", orientation: "vertical", className: "border-e" },
    { variant: "underline", className: "rounded-none" },
  ],
  defaultVariants: {
    variant: "underline",
    orientation: "horizontal",
    radius: "base",
  },
});

const triggerVariants = cva(
  [
    "inline-flex items-center gap-2 border-transparent text-sm font-medium whitespace-nowrap text-foreground-muted select-none",
    "transition-colors",
    "hover:text-foreground aria-selected:text-foreground",
    "aria-selected:forced-color-adjust-none forced-colors:aria-selected:bg-[Highlight]! forced-colors:aria-selected:text-[HighlightText]!",
    "disabled:pointer-events-none disabled:opacity-50",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        underline: "aria-selected:border-primary",
        soft: "justify-center aria-selected:bg-background",
      },
      size: {
        sm: "px-2.5 py-0.5",
        md: "px-3 py-1.5",
        lg: "px-4 py-2.5",
      },
      orientation: {
        horizontal: "",
        vertical: "justify-start",
      },
      radius,
    },
    compoundVariants: [
      {
        variant: "underline",
        orientation: "horizontal",
        className: "-mb-px border-b-2",
      },
      {
        variant: "underline",
        orientation: "vertical",
        className: "-me-px border-e-2",
      },
      { variant: "underline", className: "rounded-none" },
    ],
    defaultVariants: {
      variant: "underline",
      size: "md",
      orientation: "horizontal",
      radius: "base",
    },
  },
);

type TabsStyle = {
  variant: "underline" | "soft";
  size: "sm" | "md" | "lg";
  orientation: "horizontal" | "vertical";
  radius: keyof typeof radius;
};

type TabsContextValue = TabsStyle & {
  value: string | undefined;
  baseId: string;
  select: (value: string) => void;
};

const TabsContext = React.createContext<TabsContextValue | null>(null);

function useTabs(component: string) {
  const context = React.useContext(TabsContext);
  if (!context) throw new Error(`${component} must be used inside Tabs.`);
  return context;
}

function idFor(baseId: string, part: "tab" | "panel", value: string) {
  return `${baseId}-${part}-${value.replace(/\s+/g, "-")}`;
}

export type TabsProps = Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "defaultValue" | "onChange"
> &
  Partial<TabsStyle> & {
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    ref?: React.Ref<HTMLDivElement>;
  };

export function Tabs({
  value: controlledValue,
  defaultValue,
  onValueChange,
  variant = "underline",
  size = "md",
  orientation = "horizontal",
  radius = "base",
  ref,
  className,
  children,
  ...props
}: TabsProps) {
  const baseId = React.useId();
  const [ownValue, setOwnValue] = React.useState(defaultValue);
  const value = controlledValue ?? ownValue;

  const select = React.useCallback(
    (next: string) => {
      if (controlledValue === undefined) setOwnValue(next);
      onValueChange?.(next);
    },
    [controlledValue, onValueChange],
  );

  const context = React.useMemo(
    () => ({ value, baseId, select, variant, size, orientation, radius }),
    [value, baseId, select, variant, size, orientation, radius],
  );

  return (
    <TabsContext value={context}>
      <div
        ref={ref}
        data-orientation={orientation}
        className={cn(
          "flex gap-4",
          orientation === "horizontal" && "flex-col",
          className,
        )}
        {...props}
      >
        {children}
      </div>
    </TabsContext>
  );
}

const KEYS = {
  horizontal: { next: "ArrowRight", previous: "ArrowLeft" },
  vertical: { next: "ArrowDown", previous: "ArrowUp" },
};

export type TabsListProps = React.HTMLAttributes<HTMLDivElement> & {
  ref?: React.Ref<HTMLDivElement>;
};

export function TabsList({
  ref,
  className,
  onKeyDown,
  ...props
}: TabsListProps) {
  const { variant, orientation, radius } = useTabs("TabsList");

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;

    const list = event.currentTarget;
    const tabs = Array.from(
      list.querySelectorAll<HTMLElement>('[role="tab"]:not(:disabled)'),
    );
    const current = tabs.indexOf(document.activeElement as HTMLElement);
    if (current === -1) return;

    let { next, previous } = KEYS[orientation];
    const isRtl = getComputedStyle(list).direction === "rtl";
    if (orientation === "horizontal" && isRtl) {
      [next, previous] = [previous, next];
    }

    let target: HTMLElement | undefined;
    if (event.key === next) target = tabs[(current + 1) % tabs.length];
    else if (event.key === previous) target = tabs.at(current - 1);
    else if (event.key === "Home") target = tabs[0];
    else if (event.key === "End") target = tabs.at(-1);
    if (!target) return;

    event.preventDefault();
    target.focus();
    target.click();
  };

  return (
    <div
      ref={ref}
      role="tablist"
      aria-orientation={orientation}
      className={cn(listVariants({ variant, orientation, radius }), className)}
      onKeyDown={handleKeyDown}
      {...props}
    />
  );
}

export type TabsTriggerProps = Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  "value"
> & {
  value: string;
  ref?: React.Ref<HTMLButtonElement>;
};

export function TabsTrigger({
  value,
  ref,
  className,
  onClick,
  ...props
}: TabsTriggerProps) {
  const tabs = useTabs("TabsTrigger");
  const { variant, size, orientation, radius } = tabs;
  const isSelected = tabs.value === value;

  return (
    <button
      ref={ref}
      id={idFor(tabs.baseId, "tab", value)}
      type="button"
      role="tab"
      aria-selected={isSelected}
      aria-controls={idFor(tabs.baseId, "panel", value)}
      tabIndex={isSelected || tabs.value === undefined ? 0 : -1}
      data-state={isSelected ? "active" : "inactive"}
      className={cn(
        triggerVariants({ variant, size, orientation, radius }),
        className,
      )}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) tabs.select(value);
      }}
      {...props}
    />
  );
}

export type TabsContentProps = React.HTMLAttributes<HTMLDivElement> & {
  value: string;
  ref?: React.Ref<HTMLDivElement>;
};

export function TabsContent({ value, ref, ...props }: TabsContentProps) {
  const tabs = useTabs("TabsContent");
  const isSelected = tabs.value === value;

  return (
    <div
      ref={ref}
      id={idFor(tabs.baseId, "panel", value)}
      role="tabpanel"
      aria-labelledby={idFor(tabs.baseId, "tab", value)}
      tabIndex={0}
      hidden={!isSelected}
      data-state={isSelected ? "active" : "inactive"}
      {...props}
    />
  );
}
