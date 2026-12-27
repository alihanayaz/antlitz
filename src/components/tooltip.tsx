"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib";
import { Popover, type PopoverProps } from "./popover";

const CLOSE_DELAY = 100;

const tooltipVariants = cva("max-w-xs", {
  variants: {
    size: {
      sm: "px-2 py-1 text-xs",
      md: "px-2.5 py-1.5 text-sm",
    },
  },
  defaultVariants: { size: "sm" },
});

export type TooltipProps = Omit<
  PopoverProps,
  "as" | "id" | "popover" | "size" | "content" | "children"
> &
  VariantProps<typeof tooltipVariants> & {
    content: React.ReactNode;
    type?: "description" | "label";
    delay?: number;
    id?: string;
    children: React.ReactElement;
  };

export function Tooltip({
  content,
  type = "description",
  delay = 300,
  id,
  variant = "solid",
  size,
  side = "top",
  align = "center",
  ref,
  className,
  children,
  onToggle,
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
  const isLabel = type === "label";

  const show = () => {
    clearTimeout(timer.current);
    if (!triggerRef.current) return;
    tooltipRef.current?.showPopover({ source: triggerRef.current });
  };

  const hide = React.useCallback(() => {
    clearTimeout(timer.current);
    tooltipRef.current?.hidePopover();
  }, []);

  const hideSoon = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(hide, CLOSE_DELAY);
  };

  React.useImperativeHandle(ref, () => tooltipRef.current!, []);

  React.useEffect(() => () => clearTimeout(timer.current), []);

  React.useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      hide();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, hide]);

  return (
    <>
      <Slot
        ref={triggerRef}
        aria-labelledby={isLabel ? tooltipId : undefined}
        aria-describedby={isLabel ? undefined : tooltipId}
        onPointerEnter={(event: React.PointerEvent) => {
          if (event.pointerType === "touch") return;
          clearTimeout(timer.current);
          timer.current = setTimeout(show, delay);
        }}
        onPointerLeave={(event: React.PointerEvent) => {
          if (event.pointerType !== "touch") hideSoon();
        }}
        onPointerDown={hide}
        onFocus={(event: React.FocusEvent) => {
          if (event.currentTarget.matches(":focus-visible")) show();
        }}
        onBlur={hide}
      >
        {children}
      </Slot>
      <Popover
        as="span"
        ref={tooltipRef}
        id={tooltipId}
        popover="hint"
        variant={variant}
        side={side}
        align={align}
        role={isLabel ? undefined : "tooltip"}
        aria-hidden={isLabel || undefined}
        className={cn(tooltipVariants({ size }), className)}
        onToggle={(event) => {
          setOpen(event.newState === "open");
          onToggle?.(event);
        }}
        onPointerEnter={(event) => {
          clearTimeout(timer.current);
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
