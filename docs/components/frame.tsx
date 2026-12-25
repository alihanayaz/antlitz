import type { ReactNode } from "react";

export function Frame({
  top,
  title,
  children,
}: {
  top?: ReactNode;
  title: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-svh flex-col bg-foreground pt-bar pr-stem pb-stem">
      <div className="flex h-stem items-center gap-8 bg-background pl-stem">
        {top}
      </div>
      <div className="mt-bar ml-stem flex flex-1 flex-wrap content-end items-end justify-between gap-x-16 gap-y-8 bg-background p-bar">
        <h1 className="-mb-[0.1em] -ml-[0.045em] text-[min(12.5vw,clamp(6rem,9.4vw,12rem))] leading-[0.9] font-semibold tracking-[-0.042em]">
          {title}
        </h1>
        {children}
      </div>
    </div>
  );
}
