"use client";

import { useEffect, useRef } from "react";

export function Eyes() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const eyes = ref.current!;
    const still = matchMedia("(prefers-reduced-motion: reduce)");

    function look({ clientX, clientY }: PointerEvent) {
      if (still.matches) return;
      const { left, top, height } = eyes.getBoundingClientRect();
      eyes.style.setProperty("--x", `${clientX - left}px`);
      eyes.style.setProperty("--y", `${clientY - top - height / 2}px`);
    }

    addEventListener("pointermove", look);
    return () => removeEventListener("pointermove", look);
  }, []);

  return (
    <div ref={ref} aria-hidden className="@container mr-eye flex-1">
      <div
        className="flex w-max gap-bar transition-[translate] duration-200 ease-out motion-safe:animate-open"
        style={{
          translate:
            "clamp(0px, var(--x, 100cqw) - 50%, 100cqw - 100%) clamp(-30%, var(--y, 0px) / 80, 30%)",
        }}
      >
        <span className="size-eye bg-foreground" />
        <span className="size-eye bg-foreground transition-[scale] duration-100 motion-safe:in-active:scale-y-20" />
      </div>
    </div>
  );
}
