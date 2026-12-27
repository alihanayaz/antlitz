"use client";

import { useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { Link, Nav, Text, cn } from "antlitz";
import { headingId } from "@/lib/pages";

function watchScroll(onChange: () => void) {
  const controller = new AbortController();
  addEventListener("scroll", onChange, { signal: controller.signal });
  addEventListener("resize", onChange, { signal: controller.signal });
  return () => controller.abort();
}

function sectionsInView() {
  const headings = Array.from(document.querySelectorAll("main > h2[id]"));
  const tops = headings.map((heading) => heading.getBoundingClientRect().top);

  return headings
    .filter((_, index) => {
      const end = tops[index + 1] ?? Infinity;
      return tops[index] < innerHeight && end > 0;
    })
    .map(({ id }) => id)
    .join(" ");
}

export function OnThisPage({
  headings,
}: {
  headings: Record<string, string[]>;
}) {
  const items = headings[usePathname()] ?? [];
  const inView = useSyncExternalStore(watchScroll, sectionsInView, () => "");

  return (
    <aside className="hidden w-44 shrink-0 xl:block">
      {items.length > 1 && (
        <div className="sticky top-12 flex max-h-[calc(100dvh-6rem)] flex-col gap-2 overflow-y-auto">
          <Text
            id="on-this-page"
            size="xs"
            tone="subtle"
            className="font-mono tracking-wide uppercase"
          >
            On this page
          </Text>
          <Nav aria-labelledby="on-this-page" orientation="vertical">
            {items.map((text) => {
              const id = headingId(text);
              const isInView = inView.split(" ").includes(id);

              return (
                <Link
                  key={id}
                  href={`#${id}`}
                  variant="plain"
                  className={cn(isInView && "text-foreground")}
                >
                  {text}
                </Link>
              );
            })}
          </Nav>
        </div>
      )}
    </aside>
  );
}
