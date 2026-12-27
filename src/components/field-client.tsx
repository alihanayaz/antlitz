"use client";

import * as React from "react";
import { flushSync } from "react-dom";

const CONTROL = ":user-invalid:not([type=radio], [novalidate] *)";
const RADIOS =
  "[type=radio]:user-invalid:not([novalidate] *, :scope [aria-describedby] *)";
const HIDDEN_PART = "details:not([open]), [role=tabpanel][hidden]";

function invalidControls(id: string) {
  const element = document.getElementById(id) as HTMLInputElement | null;
  if (!element) return [];
  try {
    if (element.matches(CONTROL)) return [element];
    return Array.from(element.querySelectorAll<HTMLInputElement>(RADIOS));
  } catch {
    return [];
  }
}

function watchValidity(onChange: () => void) {
  const controller = new AbortController();
  const options = { capture: true, signal: controller.signal };
  let isPressed = false;

  const onEvent = () => {
    if (isPressed) return;
    onChange();
    setTimeout(onChange);
  };
  const onPress = () => {
    isPressed = true;
  };
  const onRelease = () => {
    isPressed = false;
    setTimeout(onChange);
  };

  for (const type of ["invalid", "input", "change", "focusout", "reset"]) {
    document.addEventListener(type, onEvent, options);
  }
  document.addEventListener("mousedown", onPress, options);
  document.addEventListener("mouseup", onRelease, options);
  document.addEventListener("dragend", onRelease, options);
  return () => controller.abort();
}

function reveal(control: HTMLElement) {
  let part = control.closest<HTMLElement>(HIDDEN_PART);
  while (part) {
    if (part instanceof HTMLDetailsElement) {
      part.open = true;
    } else {
      const tabId = part.getAttribute("aria-labelledby") ?? "";
      flushSync(() => document.getElementById(tabId)?.click());
    }
    part = part.parentElement?.closest<HTMLElement>(HIDDEN_PART) ?? null;
  }
}

function replaceBubble(id: string) {
  const controller = new AbortController();
  const options = { capture: true, signal: controller.signal };
  let isSubmitting = false;

  const onClick = ({ target }: MouseEvent) => {
    if (!(target instanceof Element)) return;
    const button = target.closest<HTMLButtonElement>("button, input");
    if (button?.type !== "submit") return;
    isSubmitting = true;
    setTimeout(() => (isSubmitting = false));
  };
  const onInvalid = (event: Event) => {
    const control = event.target as HTMLInputElement;
    if (!isSubmitting || !invalidControls(id).includes(control)) return;
    event.preventDefault();

    const firstInvalid = Array.from(control.form?.elements ?? []).find(
      (element) => element.matches(":invalid:not(fieldset)"),
    );
    if (control !== firstInvalid) return;
    reveal(control);
    control.focus();
  };

  document.addEventListener("click", onClick, options);
  document.addEventListener("invalid", onInvalid, options);
  return () => controller.abort();
}

export function ValidationMessage({ id }: { id: string }) {
  const message = React.useSyncExternalStore(
    watchValidity,
    () => invalidControls(id)[0]?.validationMessage ?? "",
    () => "",
  );

  React.useEffect(() => replaceBubble(id), [id]);

  return message || null;
}
