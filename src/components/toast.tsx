"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib";
import { Icon } from "./icon";
import { radius } from "./variants";

const toasterVariants = cva(
  "pointer-events-none fixed inset-auto m-0 w-[min(24rem,calc(100%-2rem))] overflow-visible border-0 bg-transparent p-0",
  {
    variants: {
      position: {
        "top-start": "start-4 top-4",
        "top-center": "inset-x-0 top-4 mx-auto",
        "top-end": "end-4 top-4",
        "bottom-start": "start-4 bottom-4",
        "bottom-center": "inset-x-0 bottom-4 mx-auto",
        "bottom-end": "end-4 bottom-4",
      },
    },
    defaultVariants: { position: "bottom-end" },
  },
);

const toastVariants = cva(
  [
    "pointer-events-auto relative flex items-start gap-3 border border-transparent p-4 pe-10 text-sm",
    "motion-safe:transition-[opacity,translate] motion-safe:duration-200 motion-safe:starting:opacity-0",
  ],
  {
    variants: {
      variant: {
        default: "border-border bg-background text-foreground",
        danger: "bg-danger-soft text-danger-soft-foreground",
        success: "bg-success-soft text-success-soft-foreground",
        warning: "bg-warning-soft text-warning-soft-foreground",
        info: "bg-info-soft text-info-soft-foreground",
      },
      edge: {
        top: "motion-safe:starting:-translate-y-2",
        bottom: "motion-safe:starting:translate-y-2",
      },
      radius,
    },
    defaultVariants: { variant: "default", edge: "bottom", radius: "base" },
  },
);

export type ToastOptions = {
  id?: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
  duration?: number;
  variant?: VariantProps<typeof toastVariants>["variant"];
};

type ToastRecord = ToastOptions & { id: string };

const EMPTY: ToastRecord[] = [];
let toasts = EMPTY;
let count = 0;
const listeners = new Set<() => void>();

function update(next: ToastRecord[]) {
  toasts = next;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function isOptions(input: unknown): input is ToastOptions {
  return (
    typeof input === "object" &&
    input !== null &&
    !Array.isArray(input) &&
    !React.isValidElement(input)
  );
}

export function toast(input: React.ReactNode | ToastOptions): string {
  const options = isOptions(input) ? input : { title: input };
  const id = options.id ?? `toast-${++count}`;
  const record = { ...options, id };
  const isShown = toasts.some((item) => item.id === id);

  update(
    isShown
      ? toasts.map((item) => (item.id === id ? record : item))
      : [...toasts, record],
  );
  return id;
}

toast.dismiss = (id?: string) => {
  update(id === undefined ? EMPTY : toasts.filter((item) => item.id !== id));
};

type ToasterPosition = NonNullable<
  VariantProps<typeof toasterVariants>["position"]
>;

export type ToasterProps = Omit<
  React.HTMLAttributes<HTMLElement>,
  "children" | "popover"
> &
  Pick<VariantProps<typeof toastVariants>, "radius"> & {
    position?: ToasterPosition;
    duration?: number;
    label?: string;
    dismissLabel?: string;
    ref?: React.Ref<HTMLElement>;
  };

export function Toaster({
  position = "bottom-end",
  duration = 5000,
  label = "Notifications",
  dismissLabel = "Dismiss notification",
  radius,
  ref,
  className,
  onPointerEnter,
  onPointerLeave,
  onFocus,
  onBlur,
  ...props
}: ToasterProps) {
  const items = React.useSyncExternalStore(
    subscribe,
    () => toasts,
    () => EMPTY,
  );
  const sectionRef = React.useRef<HTMLElement>(null);
  const shownCount = React.useRef(0);
  const returnFocus = React.useRef<HTMLElement>(null);
  const focusOrigin = React.useCallback(() => returnFocus.current, []);
  const [isHovered, setIsHovered] = React.useState(false);
  const [isFocused, setIsFocused] = React.useState(false);
  const edge = position.startsWith("top") ? "top" : "bottom";

  React.useImperativeHandle(ref, () => sectionRef.current!, []);

  React.useEffect(() => {
    const section = sectionRef.current;
    if (!section?.showPopover) return;
    const hasNew = items.length > shownCount.current;
    shownCount.current = items.length;
    if (section.matches(":popover-open") && !hasNew) return;
    section.hidePopover();
    section.showPopover();
  }, [items.length]);

  return (
    <section
      ref={sectionRef}
      popover="manual"
      aria-label={label}
      className={cn(toasterVariants({ position }), className)}
      onPointerEnter={(event) => {
        setIsHovered(true);
        onPointerEnter?.(event);
      }}
      onPointerLeave={(event) => {
        setIsHovered(false);
        onPointerLeave?.(event);
      }}
      onFocus={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          returnFocus.current = event.relatedTarget as HTMLElement | null;
        }
        setIsFocused(true);
        onFocus?.(event);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsFocused(false);
        }
        onBlur?.(event);
      }}
      {...props}
    >
      <ol
        aria-live="polite"
        className={cn(
          "flex gap-2",
          edge === "top" ? "flex-col-reverse" : "flex-col",
        )}
      >
        {items.map((item) => (
          <ToastItem
            key={item.id}
            item={item}
            duration={item.duration ?? duration}
            isPaused={isHovered || isFocused}
            focusOrigin={focusOrigin}
            dismissLabel={dismissLabel}
            className={cn(
              toastVariants({ variant: item.variant, edge, radius }),
            )}
          />
        ))}
      </ol>
    </section>
  );
}

type ToastItemProps = {
  item: ToastRecord;
  duration: number;
  isPaused: boolean;
  focusOrigin: () => HTMLElement | null;
  dismissLabel: string;
  className: string;
};

function ToastItem({
  item,
  duration,
  isPaused,
  focusOrigin,
  dismissLabel,
  className,
}: ToastItemProps) {
  const itemRef = React.useRef<HTMLLIElement>(null);
  const timer = React.useRef({ item, remaining: duration });

  React.useLayoutEffect(() => {
    const element = itemRef.current!;
    return () => {
      if (!element.contains(document.activeElement)) return;
      const sibling =
        element.nextElementSibling ?? element.previousElementSibling;
      const target = sibling?.lastElementChild ?? focusOrigin();
      if (target instanceof HTMLElement) target.focus();
      if (element.contains(document.activeElement)) {
        (document.activeElement as HTMLElement).blur();
      }
    };
  }, [focusOrigin]);

  React.useEffect(() => {
    if (timer.current.item !== item) {
      timer.current = { item, remaining: duration };
    }
    const current = timer.current;
    if (isPaused || !Number.isFinite(current.remaining)) return;
    const started = Date.now();
    const timeout = setTimeout(() => toast.dismiss(item.id), current.remaining);
    return () => {
      clearTimeout(timeout);
      current.remaining -= Date.now() - started;
    };
  }, [item, duration, isPaused]);

  return (
    <li
      ref={itemRef}
      role={item.variant === "danger" ? "alert" : undefined}
      className={className}
    >
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        {item.title && <div className="font-medium">{item.title}</div>}
        {item.description && (
          <div className="opacity-80">{item.description}</div>
        )}
      </div>
      {item.action && <div className="shrink-0">{item.action}</div>}
      <button
        type="button"
        aria-label={dismissLabel}
        className="absolute end-2 top-2 inline-flex size-6 items-center justify-center opacity-60 transition-opacity hover:opacity-100 focus-visible:opacity-100"
        onClick={() => toast.dismiss(item.id)}
      >
        <Icon size={14}>
          <path d="M18 6 6 18" />
          <path d="m6 6 12 12" />
        </Icon>
      </button>
    </li>
  );
}
