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

export function DialogElement({
  ref,
  ...props
}: React.ComponentProps<"dialog">) {
  const dialogRef = React.useRef<HTMLDialogElement>(null);

  React.useImperativeHandle(ref, () => dialogRef.current!, []);

  React.useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const controller = new AbortController();

    if (!("commandForElement" in HTMLButtonElement.prototype)) {
      polyfillCommands(dialog, controller.signal);
    }
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      polyfillClosedBy(dialog, controller.signal);
    }
    return () => controller.abort();
  }, []);

  return <dialog ref={dialogRef} {...props} />;
}
