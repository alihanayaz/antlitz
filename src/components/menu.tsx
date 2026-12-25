"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "@radix-ui/react-slot";
import { cn, setRef } from "@/lib";
import { Button, type ButtonProps } from "./button";
import { Popover, type PopoverProps } from "./popover";

const ITEMS = '[role="menuitem"]:not([aria-disabled="true"])';

type MenuContextValue = {
  menuId: string;
  triggerId: string;
  open: boolean;
  setOpen: (open: boolean) => void;
  setFocusTarget: (target: "first" | "last") => void;
  takeFocusTarget: () => "first" | "last";
};

const MenuContext = React.createContext<MenuContextValue | null>(null);

function useMenu(component: string) {
  const context = React.useContext(MenuContext);
  if (!context) throw new Error(`${component} must be used inside Menu.`);
  return context;
}

const itemsIn = (menu: HTMLElement) =>
  Array.from(menu.querySelectorAll<HTMLElement>(ITEMS));

export type MenuProps = {
  children: React.ReactNode;
  id?: string;
};

export function Menu({ children, id }: MenuProps) {
  const generatedId = React.useId();
  const [open, setOpen] = React.useState(false);
  const focusTarget = React.useRef<"first" | "last">("first");

  const setFocusTarget = React.useCallback((target: "first" | "last") => {
    focusTarget.current = target;
  }, []);

  const takeFocusTarget = React.useCallback(() => {
    const target = focusTarget.current;
    focusTarget.current = "first";
    return target;
  }, []);

  const context = React.useMemo(
    () => ({
      menuId: id ?? `${generatedId}-menu`,
      triggerId: `${generatedId}-trigger`,
      open,
      setOpen,
      setFocusTarget,
      takeFocusTarget,
    }),
    [id, generatedId, open, setFocusTarget, takeFocusTarget],
  );

  return (
    <MenuContext.Provider value={context}>{children}</MenuContext.Provider>
  );
}

export type MenuTriggerProps = ButtonProps;

export function MenuTrigger({ onKeyDown, ...props }: MenuTriggerProps) {
  const menu = useMenu("MenuTrigger");

  return (
    <Button
      id={menu.triggerId}
      popoverTarget={menu.menuId}
      aria-haspopup="menu"
      aria-expanded={menu.open}
      aria-controls={menu.menuId}
      onKeyDown={(event: React.KeyboardEvent<HTMLButtonElement>) => {
        onKeyDown?.(event);
        if (event.defaultPrevented) return;
        if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
        event.preventDefault();
        menu.setFocusTarget(event.key === "ArrowUp" ? "last" : "first");
        document
          .getElementById(menu.menuId)
          ?.showPopover({ source: event.currentTarget });
      }}
      {...props}
    />
  );
}

export type MenuContentProps = Omit<PopoverProps, "id" | "popover" | "size">;

export function MenuContent({
  ref,
  className,
  onKeyDown,
  ...props
}: MenuContentProps) {
  const menu = useMenu("MenuContent");
  const menuRef = React.useRef<HTMLDivElement>(null);
  const { setOpen, takeFocusTarget } = menu;

  const assignRef = React.useCallback(
    (node: HTMLDivElement | null) => {
      menuRef.current = node;
      setRef(ref, node);
    },
    [ref],
  );

  React.useEffect(() => {
    const element = menuRef.current;
    if (!element) return;
    const onToggle = (event: Event) => {
      const opened = (event as ToggleEvent).newState === "open";
      setOpen(opened);
      if (!opened) return;
      const items = itemsIn(element);
      const target = takeFocusTarget() === "last" ? items.at(-1) : items[0];
      target?.focus();
    };
    element.addEventListener("toggle", onToggle);
    return () => element.removeEventListener("toggle", onToggle);
  }, [setOpen, takeFocusTarget]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;

    const element = event.currentTarget;
    if (event.key === "Tab") {
      element.hidePopover();
      return;
    }

    const items = itemsIn(element);
    if (items.length === 0) return;
    const current = items.indexOf(document.activeElement as HTMLElement);

    let target: number | undefined;
    if (event.key === "ArrowDown") target = (current + 1) % items.length;
    else if (event.key === "ArrowUp")
      target = (current - 1 + items.length) % items.length;
    else if (event.key === "Home") target = 0;
    else if (event.key === "End") target = items.length - 1;
    else if (
      event.key.length === 1 &&
      !event.ctrlKey &&
      !event.metaKey &&
      !event.altKey
    ) {
      const key = event.key.toLowerCase();
      const ordered = [
        ...items.slice(current + 1),
        ...items.slice(0, current + 1),
      ];
      const match = ordered.find((item) =>
        item.textContent?.trim().toLowerCase().startsWith(key),
      );
      if (match) target = items.indexOf(match);
    }
    if (target === undefined) return;

    event.preventDefault();
    items[target].focus();
  };

  return (
    <Popover
      ref={assignRef}
      id={menu.menuId}
      popover="auto"
      role="menu"
      aria-labelledby={menu.triggerId}
      className={cn("min-w-40 p-1", className)}
      onKeyDown={handleKeyDown}
      {...props}
    />
  );
}

const itemVariants = cva(
  [
    "flex w-full cursor-default items-center gap-2 rounded-[calc(var(--radius)-var(--spacing))] px-2 py-1.5 text-start text-sm select-none",
    "transition-colors",
    "focus-visible:-outline-offset-2",
    "aria-disabled:pointer-events-none aria-disabled:opacity-50",
    "[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        default: "hover:bg-muted focus-visible:bg-muted",
        danger:
          "text-foreground-danger hover:bg-danger-soft focus-visible:bg-danger-soft",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

export type MenuItemProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof itemVariants> & {
    asChild?: boolean;
    ref?: React.Ref<HTMLButtonElement>;
  };

export function MenuItem({
  asChild = false,
  variant,
  disabled,
  type,
  ref,
  className,
  onClick,
  ...props
}: MenuItemProps) {
  const menu = useMenu("MenuItem");
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      ref={ref}
      role="menuitem"
      type={asChild ? type : (type ?? "button")}
      tabIndex={-1}
      aria-disabled={disabled || undefined}
      className={cn(itemVariants({ variant }), className)}
      onClick={(event: React.MouseEvent<HTMLButtonElement>) => {
        if (disabled) {
          event.preventDefault();
          return;
        }
        onClick?.(event);
        if (!event.defaultPrevented) {
          document.getElementById(menu.menuId)?.hidePopover();
        }
      }}
      {...props}
    />
  );
}

export type MenuSeparatorProps = React.HTMLAttributes<HTMLDivElement> & {
  ref?: React.Ref<HTMLDivElement>;
};

export function MenuSeparator({
  ref,
  className,
  ...props
}: MenuSeparatorProps) {
  return (
    <div
      ref={ref}
      role="separator"
      className={cn(
        "bg-border -mx-1 my-1 h-px forced-colors:bg-[CanvasText]",
        className,
      )}
      {...props}
    />
  );
}
