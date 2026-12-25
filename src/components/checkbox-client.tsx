"use client";

import * as React from "react";

type CheckboxElementProps = React.ComponentProps<"input"> & {
  indeterminate: boolean;
};

export function CheckboxElement({
  indeterminate,
  ref,
  ...props
}: CheckboxElementProps) {
  const inputRef = React.useRef<HTMLInputElement>(null);

  React.useImperativeHandle(ref, () => inputRef.current!, []);

  React.useLayoutEffect(() => {
    inputRef.current!.indeterminate = indeterminate;
  }, [indeterminate]);

  return <input ref={inputRef} type="checkbox" {...props} />;
}
