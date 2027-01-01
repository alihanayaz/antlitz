"use client";

import * as React from "react";
import { flushSync } from "react-dom";
import {
  addDays,
  addMonths,
  clamp,
  cn,
  getToday,
  isWithin,
  readDate,
  toDate,
} from "@/lib";
import { Button } from "./button";
import { Icon } from "./icon";

const UNKNOWN_DAY = "2000-01-01";

const dayButton = cn(
  "relative flex size-9.5 items-center justify-center rounded-(--radius) tabular-nums select-none",
  "transition-colors",
  "hover:bg-muted focus-visible:z-10",
  "aria-[current]:font-semibold aria-[current]:underline aria-[current]:underline-offset-4",
  "aria-disabled:cursor-not-allowed aria-disabled:line-through aria-disabled:opacity-50 aria-disabled:hover:bg-transparent",
);

const edgeOfRange = cn(
  "bg-primary text-primary-foreground hover:bg-primary-hover",
  "forced-color-adjust-none forced-colors:bg-[Highlight]! forced-colors:text-[HighlightText]!",
);

export type CalendarRange = { start: string; end: string };

type CalendarValueProps =
  | {
      range?: false;
      value?: string | null;
      defaultValue?: string | null;
      onValueChange?: (value: string) => void;
    }
  | {
      range: true;
      value?: CalendarRange | null;
      defaultValue?: CalendarRange | null;
      onValueChange?: (value: CalendarRange) => void;
    };

export type CalendarProps = Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "children" | "defaultValue" | "onChange"
> &
  CalendarValueProps & {
    locale?: string;
    previousLabel?: string;
    nextLabel?: string;
    min?: string;
    max?: string;
    disabled?: boolean | ((date: string) => boolean);
    ref?: React.Ref<HTMLDivElement>;
  };

export function Calendar({
  range = false,
  value,
  defaultValue = null,
  locale = "en",
  previousLabel = "Previous month",
  nextLabel = "Next month",
  min: minValue,
  max: maxValue,
  disabled = false,
  ref,
  className,
  onValueChange,
  ...props
}: CalendarProps) {
  const titleId = React.useId();
  const gridRef = React.useRef<HTMLTableElement>(null);
  const today = React.useSyncExternalStore(
    subscribe,
    getToday,
    () => undefined,
  );
  const { firstDay, monthOf, weekdayOf, shortWeekdayOf, fullDateOf } =
    React.useMemo(() => readLocale(locale), [locale]);

  const [ownValue, setOwnValue] = React.useState(defaultValue);
  const [picking, setPicking] = React.useState<CalendarRange | null>(null);
  const [active, setActive] = React.useState<string | null>(null);

  const min = readDate(minValue);
  const max = readDate(maxValue);
  const selected = readRange(value === undefined ? ownValue : value);
  const { start, end } = (picking ? inOrder(picking) : selected) ?? {};

  const selection = `${selected?.start}/${selected?.end}`;
  const [lastSelection, setLastSelection] = React.useState(selection);
  if (selection !== lastSelection) {
    setLastSelection(selection);
    setPicking(null);
    if (!isWithin(active, selected?.start, selected?.end)) setActive(null);
  }

  const shown =
    active ?? selected?.start ?? clamp(today ?? UNKNOWN_DAY, min, max);
  const firstOfMonth = `${shown.slice(0, -2)}01`;
  const columnOf = (date: string) =>
    (toDate(date).getUTCDay() - firstDay + 7) % 7;
  const firstShown = addDays(firstOfMonth, -columnOf(firstOfMonth));
  const weeks = [0, 7, 14, 21, 28, 35].map((week) =>
    [0, 1, 2, 3, 4, 5, 6].map((day) => addDays(firstShown, week + day)),
  );

  const isDisabled = (date: string) =>
    !isWithin(date, min, max) ||
    (typeof disabled === "function" ? disabled(date) : disabled);

  const moveTo = (date: string) => {
    const next = clamp(date, min, max);
    flushSync(() => {
      setActive(next);
      if (picking) setPicking({ ...picking, end: next });
    });
    gridRef.current
      ?.querySelector<HTMLElement>("button[tabindex='0']")
      ?.focus();
  };

  const pick = (date: string) => {
    if (isDisabled(date)) return;
    moveTo(date);
    if (range && !picking) {
      setPicking({ start: date, end: date });
      return;
    }
    const next = picking ? inOrder({ ...picking, end: date }) : date;
    setPicking(null);
    setOwnValue(next);
    (onValueChange as ((value: CalendarRange | string) => void) | undefined)?.(
      next,
    );
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    const months = event.shiftKey ? 12 : 1;
    const target = {
      ArrowLeft: () => addDays(shown, -1),
      ArrowRight: () => addDays(shown, 1),
      ArrowUp: () => addDays(shown, -7),
      ArrowDown: () => addDays(shown, 7),
      Home: () => addDays(shown, -columnOf(shown)),
      End: () => addDays(shown, 6 - columnOf(shown)),
      PageUp: () => addMonths(shown, -months),
      PageDown: () => addMonths(shown, months),
    }[event.key];
    if (!target || event.altKey || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    moveTo(target());
  };

  return (
    <div
      ref={ref}
      role="group"
      className={cn(
        "w-fit text-sm text-foreground",
        !today && !selected && "invisible",
        className,
      )}
      {...props}
    >
      <div className="mb-2 flex items-center justify-between gap-2">
        <MonthButton
          label={previousLabel}
          path="m15 18-6-6 6-6"
          disabled={!!min && firstOfMonth <= min}
          onClick={() => setActive(clamp(addMonths(shown, -1), min, max))}
        />
        <div
          id={titleId}
          aria-live="polite"
          className="font-medium"
          suppressHydrationWarning
        >
          {monthOf(firstOfMonth)}
        </div>
        <MonthButton
          label={nextLabel}
          path="m9 18 6-6-6-6"
          disabled={!!max && addMonths(firstOfMonth, 1) > max}
          onClick={() => setActive(clamp(addMonths(shown, 1), min, max))}
        />
      </div>
      <table
        ref={gridRef}
        role="grid"
        aria-labelledby={titleId}
        aria-multiselectable={range || undefined}
        className="border-separate border-spacing-x-0 border-spacing-y-0.5"
        onKeyDown={handleKeyDown}
      >
        <thead>
          <tr>
            {weeks[0]!.map((date) => (
              <th
                key={date}
                scope="col"
                abbr={weekdayOf(date)}
                className="h-8 p-0 text-xs font-normal text-foreground-subtle"
                suppressHydrationWarning
              >
                {shortWeekdayOf(date)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week) => (
            <tr key={week[0]}>
              {week.map((date) => {
                const isSelected = !!start && isWithin(date, start, end);
                const isOtherMonth = !date.startsWith(shown.slice(0, -2));
                return (
                  <td
                    key={date}
                    aria-selected={isSelected || undefined}
                    className={cn(
                      "p-0 first:rounded-s-(--radius) last:rounded-e-(--radius) aria-selected:bg-muted",
                      date === start && "rounded-s-(--radius)",
                      date === end && "rounded-e-(--radius)",
                    )}
                  >
                    <button
                      type="button"
                      aria-label={fullDateOf(date)}
                      aria-current={date === today ? "date" : undefined}
                      aria-disabled={isDisabled(date) || undefined}
                      tabIndex={date === shown ? 0 : -1}
                      className={cn(
                        dayButton,
                        isOtherMonth && "text-foreground-subtle",
                        isSelected && "text-foreground hover:bg-muted-hover",
                        (date === start || date === end) && edgeOfRange,
                      )}
                      onClick={() => pick(date)}
                      onPointerEnter={() =>
                        picking && setPicking({ ...picking, end: date })
                      }
                    >
                      {Number(date.slice(-2))}
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function MonthButton({
  label,
  path,
  disabled,
  onClick,
}: {
  label: string;
  path: string;
  disabled: boolean;
  onClick: () => void;
}) {
  return (
    <Button
      variant="ghost"
      size="icon-sm"
      aria-label={label}
      aria-disabled={disabled || undefined}
      onClick={onClick}
    >
      <Icon size={16}>
        <path d={path} />
      </Icon>
    </Button>
  );
}

function readLocale(name: string) {
  const locale: Intl.Locale & { getWeekInfo?: () => { firstDay: number } } =
    new Intl.Locale(name);
  const textOf = (options: Intl.DateTimeFormatOptions) => {
    const { format } = new Intl.DateTimeFormat(name, {
      calendar: "gregory",
      timeZone: "UTC",
      ...options,
    });
    return (date: string) => format(toDate(date));
  };

  return {
    firstDay: locale.getWeekInfo?.().firstDay ?? 1,
    monthOf: textOf({ month: "long", year: "numeric" }),
    weekdayOf: textOf({ weekday: "long" }),
    shortWeekdayOf: textOf({ weekday: "short" }),
    fullDateOf: textOf({ dateStyle: "full" }),
  };
}

function readRange(value: string | CalendarRange | null) {
  const range =
    typeof value === "string" ? { start: value, end: value } : value;
  return readDate(range?.start) && readDate(range?.end) ? range : null;
}

function inOrder({ start, end }: CalendarRange) {
  return start <= end ? { start, end } : { start: end, end: start };
}

function subscribe() {
  return () => {};
}
