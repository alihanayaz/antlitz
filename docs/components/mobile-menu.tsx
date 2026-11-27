"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Disclosure } from "antlitz";

export function MobileMenu({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <Disclosure key={pathname} summary="Menu" size="sm">
      {children}
    </Disclosure>
  );
}
