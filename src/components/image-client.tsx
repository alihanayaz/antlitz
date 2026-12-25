"use client";

import * as React from "react";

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
  onLoad,
  onError,
  ...props
}: ImageElementProps) {
  const imageRef = React.useRef<HTMLImageElement>(null);
  const cachedAtMount = React.useRef(false);
  const [status, setStatus] =
    React.useState<keyof typeof classNames>("loading");
  const [hasError, setHasError] = React.useState(false);
  const [previousSrc, setPreviousSrc] = React.useState(src);

  if (src !== previousSrc) {
    setPreviousSrc(src);
    setHasError(false);
    setStatus("loading");
  }

  React.useImperativeHandle(ref, () => imageRef.current!, []);

  React.useLayoutEffect(() => {
    const image = imageRef.current;
    if (!image?.complete) return;
    cachedAtMount.current = true;
    image.decode().then(
      () => setStatus("loaded"),
      () => setHasError(true),
    );
  }, []);

  return (
    <Comp
      ref={imageRef}
      src={(hasError || !src?.trim()) && fallback ? fallback : src}
      className={classNames[status]}
      onLoad={(event: React.SyntheticEvent<HTMLImageElement>) => {
        setStatus(cachedAtMount.current ? "loaded" : "revealed");
        onLoad?.(event);
      }}
      onError={(event: React.SyntheticEvent<HTMLImageElement>) => {
        setHasError(true);
        onError?.(event);
      }}
      {...props}
    />
  );
}
