"use client";

import * as React from "react";
import { setRef } from "@/lib";

type ImageElementProps = Omit<React.ComponentProps<"img">, "className"> & {
  as?: React.ElementType;
  src: string;
  fallback?: string;
  classNames: { loading: string; loaded: string; revealed: string };
};

export function ImageElement({
  as: Comp = "img",
  src,
  fallback,
  classNames,
  ref,
  onError,
  onLoad,
  ...props
}: ImageElementProps) {
  const [status, setStatus] =
    React.useState<keyof typeof classNames>("loading");
  const [hasError, setHasError] = React.useState(false);
  const [prevSrc, setPrevSrc] = React.useState(src);
  const cachedAtMount = React.useRef(false);

  if (src !== prevSrc) {
    setPrevSrc(src);
    setHasError(false);
    setStatus("loading");
  }

  const assignRef = React.useCallback(
    (node: HTMLImageElement | null) => {
      if (node) {
        cachedAtMount.current = node.complete;
        if (node.complete) {
          node.decode().then(
            () => setStatus("loaded"),
            () => setHasError(true),
          );
        }
      }
      setRef(ref, node);
    },
    [ref],
  );

  return (
    <Comp
      ref={assignRef}
      src={(hasError || !src?.trim()) && fallback ? fallback : src}
      className={classNames[status]}
      onError={(event: React.SyntheticEvent<HTMLImageElement>) => {
        setHasError(true);
        onError?.(event);
      }}
      onLoad={(event: React.SyntheticEvent<HTMLImageElement>) => {
        setStatus(cachedAtMount.current ? "loaded" : "revealed");
        onLoad?.(event);
      }}
      {...props}
    />
  );
}
