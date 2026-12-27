"use client";

import * as React from "react";

function requestClose(dialog: HTMLDialogElement, value?: string) {
  const cancel = new Event("cancel", { cancelable: true });
  if (dialog.open && dialog.dispatchEvent(cancel)) dialog.close(value);
}

function isOnBackdrop(dialog: HTMLDialogElement, event: MouseEvent) {
  const { left, right, top, bottom } = dialog.getBoundingClientRect();
  const isInside =
    event.clientX >= left &&
    event.clientX <= right &&
    event.clientY >= top &&
    event.clientY <= bottom;
  return event.target === dialog && !isInside;
}

function polyfillCommands(dialog: HTMLDialogElement, signal: AbortSignal) {
  const onClick = (event: MouseEvent) => {
    if (event.defaultPrevented || !(event.target instanceof Element)) return;
    const button = event.target.closest("button[commandfor]");
    if (button?.getAttribute("commandfor") !== dialog.id) return;

    const command = button.getAttribute("command");
    const value = button.getAttribute("value") ?? undefined;
    if (command === "show-modal" && !dialog.open) dialog.showModal();
    if (command === "close") dialog.close(value);
    if (command === "request-close") requestClose(dialog, value);
  };

  document.addEventListener("click", onClick, { signal });
}

function polyfillClosedBy(dialog: HTMLDialogElement, signal: AbortSignal) {
  let pressed = false;

  const onPointerDown = (event: PointerEvent) => {
    pressed = isOnBackdrop(dialog, event);
  };
  const onClick = (event: MouseEvent) => {
    const isDismissible = dialog.getAttribute("closedby") === "any";
    if (isDismissible && pressed && isOnBackdrop(dialog, event)) {
      requestClose(dialog);
    }
  };

  dialog.addEventListener("pointerdown", onPointerDown, { signal });
  dialog.addEventListener("click", onClick, { signal });
}

type DialogRef = React.RefObject<HTMLDialogElement | null>;

function usePolyfills(ref: DialogRef) {
  React.useEffect(() => {
    const dialog = ref.current!;
    const controller = new AbortController();

    if (!("commandForElement" in HTMLButtonElement.prototype)) {
      polyfillCommands(dialog, controller.signal);
    }
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      polyfillClosedBy(dialog, controller.signal);
    }
    return () => controller.abort();
  }, [ref]);
}

function useOpenState(
  ref: DialogRef,
  open?: boolean,
  onOpenChange?: (open: boolean) => void,
) {
  const latest = React.useRef({ open, onOpenChange });

  React.useEffect(() => {
    latest.current = { open, onOpenChange };
  });

  React.useEffect(() => {
    const dialog = ref.current!;
    if (open === undefined || open === dialog.open) return;
    if (open) dialog.showModal();
    else dialog.close();
  }, [ref, open]);

  React.useEffect(() => {
    const dialog = ref.current!;
    const observer = new MutationObserver(() => {
      const { open, onOpenChange } = latest.current;
      if (dialog.open !== open) onOpenChange?.(dialog.open);
    });

    observer.observe(dialog, { attributeFilter: ["open"] });
    return () => observer.disconnect();
  }, [ref]);

  React.useLayoutEffect(() => {
    const dialog = ref.current!;
    return () => {
      if (dialog.open) dialog.close();
    };
  }, [ref]);
}

function useOpenAtTop(ref: DialogRef) {
  React.useEffect(() => {
    const dialog = ref.current!;
    const onToggle = () => {
      if (dialog.open) dialog.scrollTo(0, 0);
    };

    dialog.addEventListener("toggle", onToggle);
    return () => dialog.removeEventListener("toggle", onToggle);
  }, [ref]);
}

type DialogElementProps = React.ComponentProps<"dialog"> & {
  onOpenChange?: (open: boolean) => void;
};

export function DialogElement({
  open,
  onOpenChange,
  ref,
  ...props
}: DialogElementProps) {
  const dialogRef = React.useRef<HTMLDialogElement>(null);

  React.useImperativeHandle(ref, () => dialogRef.current!, []);
  usePolyfills(dialogRef);
  useOpenState(dialogRef, open, onOpenChange);
  useOpenAtTop(dialogRef);

  return <dialog ref={dialogRef} {...props} />;
}
