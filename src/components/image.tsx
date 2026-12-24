import type * as React from "react";
import { cn } from "@/lib";
import { ImageElement } from "./image-client";

export type ImageProps = Omit<
  React.ImgHTMLAttributes<HTMLImageElement>,
  "src" | "alt"
> & {
  as?: React.ElementType;
  src: string;
  alt: string;
  fallback?: string;
  ref?: React.Ref<HTMLImageElement>;
};

export function Image({
  loading = "lazy",
  decoding = "async",
  className,
  ...props
}: ImageProps) {
  return (
    <ImageElement
      loading={loading}
      decoding={decoding}
      classNames={{
        loading: cn("bg-muted", className),
        loaded: cn(className),
        revealed: cn("motion-safe:animate-reveal", className),
      }}
      {...props}
    />
  );
}
