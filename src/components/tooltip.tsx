"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib";
import { Popover, type PopoverProps } from "./popover";

const CLOSE_GRACE_MS = 100;

const tooltipVariants = cva("max-w-xs", {
  variants: {
    size: {
      sm: "px-2 py-1 text-xs",
      md: "px-2.5 py-1.5 text-sm",
    },
  },
  defaultVariants: {
    size: "sm",
  },
});

export type TooltipProps = Omit<
  PopoverProps,
  "id" | "popover" | "size" | "content" | "children"
> &
  VariantProps<typeof tooltipVariants> & {
    content: React.ReactNode;
    children: React.ReactElement;
    type?: "description" | "label";
    delay?: number;
    id?: string;
  };

export function Tooltip({
  content,
  children,
  type = "description",
  delay = 300,
  id,
  variant = "solid",
  size,
  side = "top",
  align = "center",
  radius,
  className,
  onPointerEnter,
  onPointerLeave,
  ...props
}: TooltipProps) {
  const generatedId = React.useId();
  const tooltipId = id ?? `${generatedId}-tooltip`;
  const triggerRef = React.useRef<HTMLElement>(null);
  const tooltipRef = React.useRef<HTMLDivElement>(null);
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined);
  const [open, setOpen] = React.useState(false);
  const labels = type === "label";

  const clear = () => clearTimeout(timer.current);

  const show = React.useCallback(() => {
    clearTimeout(timer.current);
    const tooltip = tooltipRef.current;
    const trigger = triggerRef.current;
    if (!tooltip || !trigger) return;
    tooltip.showPopover({ source: trigger });
  }, []);

  const hide = React.useCallback(() => {
    clearTimeout(timer.current);
    tooltipRef.current?.hidePopover();
  }, []);

  const hideSoon = () => {
    clear();
    timer.current = setTimeout(hide, CLOSE_GRACE_MS);
  };

  React.useEffect(() => {
    const tooltip = tooltipRef.current;
    if (!tooltip) return;
    const sync = (event: Event) =>
      setOpen((event as ToggleEvent).newState === "open");
    tooltip.addEventListener("toggle", sync);
    return () => {
      tooltip.removeEventListener("toggle", sync);
      clearTimeout(timer.current);
    };
  }, []);

  React.useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") hide();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, hide]);

  return (
    <>
      <Slot
        ref={triggerRef}
        aria-describedby={labels ? undefined : tooltipId}
        aria-labelledby={labels ? tooltipId : undefined}
        onPointerEnter={(event: React.PointerEvent) => {
          if (event.pointerType === "touch") return;
          clear();
          timer.current = setTimeout(show, delay);
        }}
        onPointerLeave={(event: React.PointerEvent) => {
          if (event.pointerType === "touch") return;
          hideSoon();
        }}
        onFocus={(event: React.FocusEvent<HTMLElement>) => {
          if (event.currentTarget.matches(":focus-visible")) show();
        }}
        onBlur={hide}
      >
        {children}
      </Slot>
      <Popover
        ref={tooltipRef}
        id={tooltipId}
        popover="hint"
        role={labels ? undefined : "tooltip"}
        aria-hidden={labels || undefined}
        variant={variant}
        side={side}
        align={align}
        radius={radius}
        className={cn(tooltipVariants({ size }), className)}
        onPointerEnter={(event) => {
          clear();
          onPointerEnter?.(event);
        }}
        onPointerLeave={(event) => {
          hideSoon();
          onPointerLeave?.(event);
        }}
        {...props}
      >
        {content}
      </Popover>
    </>
  );
}
