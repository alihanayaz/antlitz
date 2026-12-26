"use client";

import type * as React from "react";

type ButtonElementProps = React.ComponentProps<"button"> & {
  isLoading: boolean;
};

export function ButtonElement({
  isLoading,
  onClick,
  ...props
}: ButtonElementProps) {
  return <button {...props} onClick={isLoading ? ignoreClick : onClick} />;
}

function ignoreClick(event: React.MouseEvent) {
  event.preventDefault();
  event.stopPropagation();
}
