"use client";

import { usePathname } from "next/navigation";
import { Link, type NextLinkProps } from "antlitz/next";

export function NavLink({ href, ...props }: NextLinkProps) {
  const pathname = usePathname();

  return (
    <Link
      href={href}
      variant="plain"
      aria-current={pathname === href ? "page" : undefined}
      {...props}
    />
  );
}
