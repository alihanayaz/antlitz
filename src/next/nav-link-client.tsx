"use client";

import NextLink, { type LinkProps } from "next/link";
import { usePathname } from "next/navigation";

const normalize = (path: string) =>
  new URL(path, "http://n").pathname.replace(/(.)\/$/, "$1");

function currentValue(href: string, pathname: string | null, exact?: boolean) {
  if (!pathname || !href.startsWith("/")) return undefined;
  const page = normalize(pathname);
  const target = normalize(href);
  if (page === target) return "page";
  return !exact && page.startsWith(`${target}/`) ? "true" : undefined;
}

type CurrentLinkProps = Omit<LinkProps, "href"> & {
  href: string;
  "data-exact"?: boolean;
};

export function CurrentLink({
  href,
  "data-exact": exact,
  ...props
}: CurrentLinkProps) {
  const pathname = usePathname();

  return (
    <NextLink
      href={href}
      aria-current={currentValue(href, pathname, exact)}
      {...props}
    />
  );
}
