"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib";
import { Icon } from "./icon";
import { radius } from "./variants";

const avatarVariants = cva(
  [
    "relative inline-flex shrink-0 items-center justify-center overflow-hidden align-middle font-medium select-none",
    "[&_svg]:size-[60%]",
  ],
  {
    variants: {
      variant: {
        soft: "bg-muted text-foreground-muted",
        outline: "border-border text-foreground-muted border",
        solid: "bg-primary text-primary-foreground",
      },
      size: {
        sm: "size-7.5 text-xs",
        md: "size-9.5 text-sm",
        lg: "size-11.5 text-base",
      },
      radius,
    },
    defaultVariants: {
      variant: "soft",
      size: "md",
      radius: "none",
    },
  },
);

export type AvatarProps = React.HTMLAttributes<HTMLSpanElement> &
  VariantProps<typeof avatarVariants> & {
    src?: string;
    alt: string;
    ref?: React.Ref<HTMLSpanElement>;
  };

export function Avatar({
  src,
  alt,
  variant,
  size,
  radius,
  children,
  ref,
  className,
  ...props
}: AvatarProps) {
  const [failedSrc, setFailedSrc] = React.useState<string>();
  const showImage = Boolean(src?.trim()) && src !== failedSrc;

  const checkImage = React.useCallback(
    (node: HTMLImageElement | null) => {
      if (node?.complete) node.decode().catch(() => setFailedSrc(src));
    },
    [src],
  );

  return (
    <span
      ref={ref}
      role={alt ? "img" : undefined}
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
      className={cn(avatarVariants({ variant, size, radius }), className)}
      {...props}
    >
      <span aria-hidden="true" className="contents">
        {children ?? (
          <Icon>
            <circle cx="12" cy="8" r="4" />
            <path d="M4 21a8 8 0 0 1 16 0" />
          </Icon>
        )}
      </span>
      {showImage && (
        <img
          ref={checkImage}
          src={src}
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 size-full object-cover"
          onError={() => setFailedSrc(src)}
        />
      )}
    </span>
  );
}
