"use client";

import * as React from "react";
import { setRef } from "@/lib";

type CheckboxElementProps = React.ComponentProps<"input"> & {
  indeterminate: boolean;
};

export function CheckboxElement({
  indeterminate,
  ref,
  ...props
}: CheckboxElementProps) {
  const assignRef = React.useCallback(
    (node: HTMLInputElement | null) => {
      if (node) node.indeterminate = indeterminate;
      setRef(ref, node);
    },
    [ref, indeterminate],
  );

  return <input ref={assignRef} type="checkbox" {...props} />;
}
