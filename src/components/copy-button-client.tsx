"use client";

import type * as React from "react";
import { useCopy } from "@/hooks/use-copy";

type ByStatus<T> = Record<ReturnType<typeof useCopy>["status"], T>;

type CopyElementProps = React.ComponentProps<"button"> & {
  text: string;
  labels: ByStatus<string>;
  icons?: ByStatus<React.ReactNode>;
};

export function CopyElement({
  text,
  labels,
  icons,
  onClick,
  ...props
}: CopyElementProps) {
  const { status, copy } = useCopy();

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(event);
    if (!event.defaultPrevented) copy(text);
  };

  return (
    <>
      <button
        aria-label={icons && labels[status]}
        {...props}
        type="button"
        onClick={handleClick}
      >
        {icons ? icons[status] : labels[status]}
      </button>
      <span role="status" className="sr-only">
        {status !== "idle" && labels[status]}
      </span>
    </>
  );
}
