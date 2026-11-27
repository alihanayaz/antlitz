"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Text } from "antlitz";
import { Link } from "antlitz/next";

export function NavLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  const pathname = usePathname();

  return (
    <Text
      as={Link}
      href={href}
      variant="plain"
      size="sm"
      tone="muted"
      aria-current={pathname === href ? "page" : undefined}
      className="hover:text-foreground aria-[current=page]:text-foreground transition-colors aria-[current=page]:font-medium"
    >
      {children}
    </Text>
  );
}
