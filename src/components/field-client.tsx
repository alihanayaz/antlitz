"use client";

import * as React from "react";

const CONTROL = ":user-invalid:not([type=radio], [novalidate] *)";
const RADIOS =
  "[type=radio]:user-invalid:not([novalidate] *, :scope [aria-describedby] *)";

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

function replaceBubble(id: string) {
  const controller = new AbortController();
  const options = { capture: true, signal: controller.signal };
  let isSubmitting = false;

  const onClick = ({ target }: MouseEvent) => {
    if (!(target instanceof Element)) return;
    const button = target.closest<HTMLButtonElement>("button, input");
    isSubmitting = button?.type === "submit";
    setTimeout(() => (isSubmitting = false));
  };
  const onInvalid = (event: Event) => {
    const control = event.target as HTMLInputElement;
    if (!isSubmitting || !invalidControls(id).includes(control)) return;
    event.preventDefault();

    const firstInvalid = Array.from(control.form?.elements ?? []).find(
      (element) => element.matches(":invalid:not(fieldset)"),
    );
    if (control === firstInvalid) control.focus();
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
