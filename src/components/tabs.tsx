"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib";
import { radius } from "./variants";

const tabsVariants = cva("flex gap-4", {
  variants: {
    orientation: {
      horizontal: "flex-col",
      vertical: "flex-row",
    },
  },
  defaultVariants: { orientation: "horizontal" },
});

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
      orientation: {
        horizontal: "",
        vertical: "justify-start",
      },
      size: {
        sm: "px-2.5 py-0.5",
        md: "px-3 py-1.5",
        lg: "px-4 py-2.5",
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
      orientation: "horizontal",
      size: "md",
      radius: "base",
    },
  },
);

type TabsVariant = "underline" | "soft";
type TabsSize = "sm" | "md" | "lg";
type TabsRadius = VariantProps<typeof listVariants>["radius"];
type TabsOrientation = "horizontal" | "vertical";

type TabsContextValue = {
  value: string | undefined;
  select: (value: string) => void;
  baseId: string;
  orientation: TabsOrientation;
  variant: TabsVariant;
  size: TabsSize;
  radius: TabsRadius;
};

const TabsContext = React.createContext<TabsContextValue | null>(null);

function useTabs(component: string) {
  const context = React.useContext(TabsContext);
  if (!context) throw new Error(`${component} must be used inside Tabs.`);
  return context;
}

const idFor = (baseId: string, part: string, value: string) =>
  `${baseId}-${part}-${value.replace(/\s+/g, "-")}`;

export type TabsProps = Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "defaultValue" | "onChange"
> & {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  orientation?: TabsOrientation;
  variant?: TabsVariant;
  size?: TabsSize;
  radius?: TabsRadius;
  ref?: React.Ref<HTMLDivElement>;
};

export function Tabs({
  value: valueProp,
  defaultValue,
  onValueChange,
  orientation = "horizontal",
  variant = "underline",
  size = "md",
  radius = "base",
  ref,
  className,
  children,
  ...props
}: TabsProps) {
  const baseId = React.useId();
  const [uncontrolled, setUncontrolled] = React.useState(defaultValue);
  const value = valueProp ?? uncontrolled;

  const select = React.useCallback(
    (next: string) => {
      if (valueProp === undefined) setUncontrolled(next);
      onValueChange?.(next);
    },
    [valueProp, onValueChange],
  );

  const context = React.useMemo(
    () => ({ value, select, baseId, orientation, variant, size, radius }),
    [value, select, baseId, orientation, variant, size, radius],
  );

  return (
    <TabsContext.Provider value={context}>
      <div
        ref={ref}
        data-orientation={orientation}
        className={cn(tabsVariants({ orientation }), className)}
        {...props}
      >
        {children}
      </div>
    </TabsContext.Provider>
  );
}

const KEYS = {
  horizontal: { next: "ArrowRight", previous: "ArrowLeft" },
  vertical: { next: "ArrowDown", previous: "ArrowUp" },
} as const;

export type TabsListProps = React.HTMLAttributes<HTMLDivElement> & {
  ref?: React.Ref<HTMLDivElement>;
};

export function TabsList({
  ref,
  className,
  onKeyDown,
  ...props
}: TabsListProps) {
  const { orientation, variant, radius } = useTabs("TabsList");

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;

    const tabs = Array.from(
      event.currentTarget.querySelectorAll<HTMLButtonElement>(
        '[role="tab"]:not(:disabled)',
      ),
    );
    const current = tabs.indexOf(document.activeElement as HTMLButtonElement);
    if (current === -1) return;

    const rtl =
      orientation === "horizontal" &&
      getComputedStyle(event.currentTarget).direction === "rtl";
    const keys = KEYS[orientation];
    const next: string = rtl ? keys.previous : keys.next;
    const previous: string = rtl ? keys.next : keys.previous;

    let target: number | undefined;
    if (event.key === next) target = (current + 1) % tabs.length;
    else if (event.key === previous)
      target = (current - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home") target = 0;
    else if (event.key === "End") target = tabs.length - 1;
    if (target === undefined) return;

    event.preventDefault();
    tabs[target].focus();
    tabs[target].click();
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
  const selected = tabs.value === value;

  return (
    <button
      ref={ref}
      type="button"
      role="tab"
      id={idFor(tabs.baseId, "tab", value)}
      aria-selected={selected}
      aria-controls={idFor(tabs.baseId, "panel", value)}
      tabIndex={selected || tabs.value === undefined ? 0 : -1}
      data-state={selected ? "active" : "inactive"}
      className={cn(
        triggerVariants({
          variant: tabs.variant,
          orientation: tabs.orientation,
          size: tabs.size,
          radius: tabs.radius,
        }),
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
  const selected = tabs.value === value;

  return (
    <div
      ref={ref}
      role="tabpanel"
      id={idFor(tabs.baseId, "panel", value)}
      aria-labelledby={idFor(tabs.baseId, "tab", value)}
      tabIndex={0}
      hidden={!selected}
      data-state={selected ? "active" : "inactive"}
      {...props}
    />
  );
}
