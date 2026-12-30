"use client";

import * as React from "react";
import { Combobox as BaseCombobox } from "@base-ui/react/combobox";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib";
import { Icon } from "./icon";
import { chevronVariants, selectVariants } from "./select-variants";
import { fieldBox, fieldVariants } from "./variants";

const chipBoxVariants = cva("relative flex-wrap", {
  variants: {
    size: {
      sm: "gap-0.75 p-0.75 pe-7",
      md: "gap-1 p-1 pe-8",
      lg: "gap-1.5 p-1.5 pe-9",
    },
  },
  defaultVariants: { size: "md" },
});

const chipInputVariants = cva("w-24 flex-1 p-0", {
  variants: {
    size: {
      sm: "h-5.5 ps-1.75",
      md: "h-7 ps-2",
      lg: "h-8 ps-2",
    },
  },
  defaultVariants: { size: "md" },
});

const chipVariants = cva(
  "flex max-w-full min-w-0 cursor-default items-center rounded-[inherit] text-sm select-none",
  {
    variants: {
      variant: {
        soft: "bg-background",
        outline: "bg-muted",
        plain: "bg-muted",
      },
      size: {
        sm: "h-5.5 px-1.75",
        md: "h-7 px-2",
        lg: "h-8 px-2",
      },
    },
    defaultVariants: { variant: "outline", size: "md" },
  },
);

export type ComboboxItem = {
  value: string;
  label: string;
  disabled?: boolean;
};

export type ComboboxProps<Multiple extends boolean = false> = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "defaultValue" | "list" | "onChange" | "size" | "type" | "value"
> &
  VariantProps<typeof fieldVariants> &
  VariantProps<typeof selectVariants> & {
    items: readonly (string | ComboboxItem)[];
    multiple?: Multiple;
    value?: Multiple extends true ? readonly string[] : string | null;
    defaultValue?: Multiple extends true ? readonly string[] : string | null;
    emptyLabel?: string;
    removeLabel?: string;
    onValueChange?: (
      value: Multiple extends true ? string[] : string | null,
    ) => void;
    ref?: React.Ref<HTMLInputElement>;
  };

type Value = string | readonly string[] | null | undefined;

type InputKeyboardEvent = React.KeyboardEvent<HTMLInputElement> & {
  preventBaseUIHandler: () => void;
};

const NO_CHIPS: readonly string[] = [];

export function Combobox<Multiple extends boolean = false>({
  items,
  multiple,
  value,
  defaultValue,
  emptyLabel = "No results",
  removeLabel = "Remove",
  variant,
  size,
  radius,
  name,
  form,
  autoComplete,
  placeholder,
  disabled,
  readOnly,
  required,
  ref,
  className,
  onValueChange,
  onKeyDown,
  ...props
}: ComboboxProps<Multiple>) {
  const wrapperRef = React.useRef<HTMLDivElement & HTMLSpanElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const changeRef = React.useRef<HTMLSelectElement>(null);
  const [ownValue = defaultValue, setOwnValue] = React.useState<Value>();
  const currentValue: Value = value === undefined ? ownValue : value;
  const chips = Array.isArray(currentValue) ? currentValue : NO_CHIPS;
  const Box = multiple ? BaseCombobox.Chips : "span";
  const choices = React.useMemo(() => items.map(toItem), [items]);
  const collection = React.useMemo(
    () =>
      BaseCombobox.createItems(choices, {
        getValue: (item) => item.value,
        getLabel: (item) => item.label,
      }),
    [choices],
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

  const handleValueChange = (next: string | string[] | null) => {
    setOwnValue(next);
    (onValueChange as ((value: Value) => void) | undefined)?.(next);
    setTimeout(() =>
      changeRef.current?.dispatchEvent(new Event("change", { bubbles: true })),
    );
  };

  const handleKeyDown = (event: InputKeyboardEvent) => {
    onKeyDown?.(event);
    const isOpen = event.currentTarget.ariaExpanded === "true";
    if (event.key === "Enter" && isOpen) event.preventDefault();
    if (event.key === "Escape" && !isOpen && multiple) {
      event.preventBaseUIHandler();
    }
  };

  return (
    <BaseCombobox.Root
      items={collection}
      multiple={Boolean(multiple)}
      value={currentValue ?? (multiple ? NO_CHIPS : null)}
      name={name}
      form={form}
      autoComplete={autoComplete}
      disabled={disabled}
      readOnly={readOnly}
      filter={matchesEveryWord}
      autoHighlight
      onValueChange={handleValueChange}
    >
      <Box
        ref={wrapperRef}
        className={cn(
          fieldVariants({ variant, radius }),
          fieldBox,
          multiple && chipBoxVariants({ size }),
          className,
        )}
      >
        {chips.map((chip) => {
          const label =
            choices.find((choice) => choice.value === chip)?.label ?? chip;
          return (
            <BaseCombobox.Chip
              key={chip}
              className={chipVariants({ variant, size })}
            >
              <span className="truncate">{label}</span>
              {!readOnly && (
                <BaseCombobox.ChipRemove
                  aria-label={`${removeLabel} ${label}`}
                  className="-me-1.75 flex h-full w-6 shrink-0 items-center justify-center text-foreground-subtle transition-colors hover:text-foreground"
                >
                  <Icon size={14}>
                    <path d="M18 6 6 18M6 6l12 12" />
                  </Icon>
                </BaseCombobox.ChipRemove>
              )}
            </BaseCombobox.Chip>
          );
        })}
        <BaseCombobox.Input
          ref={inputRef}
          required={required && chips.length === 0}
          aria-required={required || undefined}
          placeholder={chips.length === 0 ? placeholder : undefined}
          className={cn(
            selectVariants({ size }),
            "placeholder:text-foreground-subtle",
            multiple && chipInputVariants({ size }),
          )}
          onChange={(event) => event.stopPropagation()}
          onKeyDown={handleKeyDown}
          {...props}
        />
        <select ref={changeRef} hidden />
        <Icon
          className={cn(
            chevronVariants({ size }),
            multiple && "absolute inset-y-0 end-0 my-auto",
          )}
        >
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
      </Box>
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
