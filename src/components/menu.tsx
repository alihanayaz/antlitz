"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot, Slottable } from "@radix-ui/react-slot";
import { cn } from "@/lib";
import { Button, type ButtonProps } from "./button";
import { Icon } from "./icon";
import { Popover, type PopoverProps } from "./popover";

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

type MenuContextValue = {
  menuId: string;
  triggerId: string;
  open: boolean;
  setOpen: (open: boolean) => void;
};

const MenuContext = React.createContext<MenuContextValue | null>(null);

function useMenu(component: string) {
  const context = React.useContext(MenuContext);
  if (!context) throw new Error(`${component} must be used inside Menu.`);
  return context;
}

function itemsIn(menu: HTMLElement) {
  return Array.from(
    menu.querySelectorAll<HTMLElement>(
      '[role^="menuitem"]:not([aria-disabled="true"])',
    ),
  );
}

function findByLetter(items: HTMLElement[], current: number, letter: string) {
  const ordered = [...items.slice(current + 1), ...items.slice(0, current + 1)];
  return ordered.find((item) =>
    item.textContent?.trim().toLowerCase().startsWith(letter.toLowerCase()),
  );
}

export type MenuProps = {
  id?: string;
  children: React.ReactNode;
};

export function Menu({ id, children }: MenuProps) {
  const generatedId = React.useId();
  const menuId = id ?? `${generatedId}-menu`;
  const triggerId = `${generatedId}-trigger`;
  const [open, setOpen] = React.useState(false);

  const context = React.useMemo(
    () => ({ menuId, triggerId, open, setOpen }),
    [menuId, triggerId, open],
  );

  return <MenuContext value={context}>{children}</MenuContext>;
}

export type MenuTriggerProps = ButtonProps;

export function MenuTrigger({ onKeyDown, ...props }: MenuTriggerProps) {
  const { menuId, triggerId, open } = useMenu("MenuTrigger");

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;

    event.preventDefault();
    const menu = document.getElementById(menuId);
    if (!menu) return;
    menu.showPopover({ source: event.currentTarget });
    if (event.key === "ArrowUp") itemsIn(menu).at(-1)?.focus();
  };

  return (
    <Button
      id={triggerId}
      popoverTarget={menuId}
      aria-haspopup="menu"
      aria-expanded={open}
      aria-controls={menuId}
      onKeyDown={handleKeyDown}
      {...props}
    />
  );
}

export type MenuContentProps = Omit<PopoverProps, "id" | "popover" | "size">;

export function MenuContent({
  className,
  onToggle,
  onKeyDown,
  ...props
}: MenuContentProps) {
  const { menuId, triggerId, setOpen } = useMenu("MenuContent");

  const handleToggle = (event: React.ToggleEvent<HTMLDivElement>) => {
    onToggle?.(event);
    const menu = event.currentTarget;
    if (event.target !== menu) return;

    const isOpen = event.newState === "open";
    setOpen(isOpen);
    if (isOpen && !menu.contains(document.activeElement)) {
      itemsIn(menu)[0]?.focus();
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;

    const { key, currentTarget: menu } = event;
    if (key === "Tab") {
      menu.hidePopover();
      return;
    }

    const items = itemsIn(menu);
    const current = items.indexOf(document.activeElement as HTMLElement);
    const hasModifier = event.ctrlKey || event.metaKey || event.altKey;

    let target: HTMLElement | undefined;
    if (key === "ArrowDown") target = items[(current + 1) % items.length];
    else if (key === "ArrowUp") target = items.at(current - 1);
    else if (key === "Home") target = items[0];
    else if (key === "End") target = items.at(-1);
    else if (key.length === 1 && !hasModifier)
      target = findByLetter(items, current, key);
    if (!target) return;

    event.preventDefault();
    target.focus();
  };

  return (
    <Popover
      id={menuId}
      popover="auto"
      role="menu"
      aria-labelledby={triggerId}
      className={cn("min-w-40 p-1", className)}
      onToggle={handleToggle}
      onKeyDown={handleKeyDown}
      {...props}
    />
  );
}

export type MenuItemProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof itemVariants> &
  Pick<ButtonProps, "command" | "commandFor"> & {
    asChild?: boolean;
    checked?: boolean;
    ref?: React.Ref<HTMLButtonElement>;
  };

export function MenuItem({
  asChild = false,
  checked,
  command,
  commandFor,
  variant,
  type,
  disabled,
  ref,
  className,
  children,
  onClick,
  ...props
}: MenuItemProps) {
  const { menuId } = useMenu("MenuItem");
  const Comp = asChild ? Slot : "button";
  const isChoice = checked !== undefined;
  const invoker = { command, commandfor: commandFor };

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
    if (event.defaultPrevented) return;
    document.getElementById(menuId)?.hidePopover();
  };

  return (
    <Comp
      ref={ref}
      type={asChild ? type : (type ?? "button")}
      role={isChoice ? "menuitemradio" : "menuitem"}
      aria-checked={checked}
      aria-disabled={disabled || undefined}
      tabIndex={-1}
      className={cn(itemVariants({ variant }), className)}
      onClick={handleClick}
      {...invoker}
      {...props}
    >
      <Slottable>{children}</Slottable>
      {isChoice && (
        <Icon className={cn("ms-auto", !checked && "invisible")}>
          <path d="M20 6 9 17l-5-5" />
        </Icon>
      )}
    </Comp>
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
        "-mx-1 my-1 h-px bg-border forced-colors:bg-[CanvasText]",
        className,
      )}
      {...props}
    />
  );
}
