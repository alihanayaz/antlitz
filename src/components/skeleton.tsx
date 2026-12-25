import type * as React from "react";
import { cn } from "@/lib";

export type SkeletonProps = React.HTMLAttributes<HTMLDivElement> & {
  ref?: React.Ref<HTMLDivElement>;
};

export function Skeleton({ ref, className, ...props }: SkeletonProps) {
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn(
        "w-full animate-pulse rounded-(--radius) bg-muted forced-colors:bg-[GrayText]",
        className,
      )}
      {...props}
    />
  );
}
