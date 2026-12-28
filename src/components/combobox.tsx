"use client";

import * as React from "react";
import { Combobox as BaseCombobox } from "@base-ui/react/combobox";
import type { VariantProps } from "class-variance-authority";
import { cn } from "@/lib";
import { Icon } from "./icon";
import { chevronVariants, selectVariants } from "./select-variants";
import { fieldBox, fieldVariants } from "./variants";

export type ComboboxItem = {
  value: string;
  label: string;
  disabled?: boolean;
};

export type ComboboxProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "defaultValue" | "list" | "onChange" | "size" | "type" | "value"
> &
  VariantProps<typeof fieldVariants> &
  VariantProps<typeof selectVariants> & {
    items: readonly (string | ComboboxItem)[];
    value?: string | null;
    defaultValue?: string | null;
    emptyLabel?: string;
    onValueChange?: (value: string | null) => void;
    ref?: React.Ref<HTMLInputElement>;
  };

export function Combobox({
  items,
  value,
  defaultValue = null,
  emptyLabel = "No results",
  variant,
  size,
  radius,
  name,
  form,
  autoComplete,
  disabled,
  readOnly,
  ref,
  className,
  onValueChange,
  onKeyDown,
  ...props
}: ComboboxProps) {
  const wrapperRef = React.useRef<HTMLSpanElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [ownValue = defaultValue, setOwnValue] = React.useState<
    string | null
  >();
  const collection = React.useMemo(
    () =>
      BaseCombobox.createItems(items.map(toItem), {
        getValue: (item) => item.value,
        getLabel: (item) => item.label,
      }),
    [items],
  );

  const { contains } = BaseCombobox.useFilter();
  const matchesEveryWord = React.useCallback(
    (item: ComboboxItem, query: string) =>
      withoutDotlessI(query)
        .trim()
        .split(/\s+/)
        .every((word) => contains(withoutDotlessI(item.label), word)),
    [contains],
  );

  React.useImperativeHandle(ref, () => inputRef.current!, []);

  React.useEffect(() => {
    const owner = inputRef.current?.form;
    const handleReset = () => setOwnValue(undefined);
    owner?.addEventListener("reset", handleReset);
    return () => owner?.removeEventListener("reset", handleReset);
  }, []);

  const handleValueChange = (next: string | null) => {
    setOwnValue(next);
    onValueChange?.(next);
    setTimeout(() =>
      inputRef.current?.dispatchEvent(new Event("change", { bubbles: true })),
    );
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    onKeyDown?.(event);
    const isOpen = event.currentTarget.ariaExpanded === "true";
    if (event.key === "Enter" && isOpen) event.preventDefault();
  };

  return (
    <BaseCombobox.Root
      items={collection}
      value={value === undefined ? ownValue : value}
      name={name}
      form={form}
      autoComplete={autoComplete}
      disabled={disabled}
      readOnly={readOnly}
      filter={matchesEveryWord}
      autoHighlight
      onValueChange={handleValueChange}
    >
      <span
        ref={wrapperRef}
        className={cn(fieldVariants({ variant, radius }), fieldBox, className)}
      >
        <BaseCombobox.Input
          ref={inputRef}
          className={cn(
            selectVariants({ size }),
            "placeholder:text-foreground-subtle",
          )}
          onKeyDown={handleKeyDown}
          {...props}
        />
        <Icon className={chevronVariants({ size })}>
          <path d="m6 9 6 6 6-6" />
        </Icon>
        <BaseCombobox.Portal container={wrapperRef}>
          <BaseCombobox.Positioner
            ref={showInTopLayer}
            anchor={wrapperRef}
            popover="manual"
            align="start"
            sideOffset={6}
            className="inset-auto m-0 overflow-visible border-0 bg-transparent p-0"
          >
            <BaseCombobox.Popup className="w-(--anchor-width) min-w-40 rounded-(--radius) border border-border bg-background text-sm text-foreground data-ending-style:opacity-0 data-starting-style:opacity-0 motion-safe:transition-opacity">
              <BaseCombobox.Empty>
                <div className="px-3 py-2.5 text-foreground-muted">
                  {emptyLabel}
                </div>
              </BaseCombobox.Empty>
              <BaseCombobox.List className="max-h-[min(18rem,var(--available-height))] scroll-py-1 overflow-y-auto overscroll-contain p-1 outline-none data-empty:p-0">
                {(item: ComboboxItem) => (
                  <BaseCombobox.Item
                    key={item.value}
                    value={item.value}
                    disabled={item.disabled}
                    className="flex cursor-default items-center justify-between gap-2 rounded-[calc(var(--radius)-var(--spacing))] px-2 py-1.5 select-none data-disabled:opacity-50 data-highlighted:bg-muted"
                  >
                    {item.label}
                    <BaseCombobox.ItemIndicator>
                      <Icon size={16}>
                        <path d="M20 6 9 17l-5-5" />
                      </Icon>
                    </BaseCombobox.ItemIndicator>
                  </BaseCombobox.Item>
                )}
              </BaseCombobox.List>
            </BaseCombobox.Popup>
          </BaseCombobox.Positioner>
        </BaseCombobox.Portal>
      </span>
    </BaseCombobox.Root>
  );
}

function toItem(item: string | ComboboxItem): ComboboxItem {
  return typeof item === "string" ? { value: item, label: item } : item;
}

function withoutDotlessI(text: string) {
  return text.replaceAll("ı", "i");
}

function showInTopLayer(element: HTMLDivElement | null) {
  element?.showPopover?.();
}
