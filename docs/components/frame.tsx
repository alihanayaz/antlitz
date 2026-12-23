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
    <div className="bg-foreground pt-bar pr-stem pb-stem flex min-h-svh flex-col">
      <div className="bg-background h-stem pl-stem flex items-center gap-8">
        {top}
      </div>
      <div className="bg-background mt-bar ml-stem p-bar flex flex-1 flex-wrap content-end items-end justify-between gap-x-16 gap-y-8">
        <h1 className="-mb-[0.1em] -ml-[0.045em] text-[min(12.5vw,clamp(6rem,9.4vw,12rem))] leading-[0.9] font-semibold tracking-[-0.042em]">
          {title}
        </h1>
        {children}
      </div>
    </div>
  );
}
