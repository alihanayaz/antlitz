"use client";

import * as React from "react";

export function AvatarImage({ src }: { src: string }) {
  const [failedSrc, setFailedSrc] = React.useState<string>();

  const checkImage = React.useCallback(
    (node: HTMLImageElement | null) => {
      if (node?.complete) node.decode().catch(() => setFailedSrc(src));
    },
    [src],
  );

  if (src === failedSrc) return null;

  return (
    <img
      ref={checkImage}
      src={src}
      alt=""
      loading="lazy"
      decoding="async"
      className="absolute inset-0 size-full object-cover"
      onError={() => setFailedSrc(src)}
    />
  );
}
