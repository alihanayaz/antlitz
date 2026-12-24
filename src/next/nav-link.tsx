import { Link as BaseLink } from "@/components/link";
import type { NextLinkProps } from "./link";
import { CurrentLink } from "./nav-link-client";

export type NavLinkProps = Omit<NextLinkProps, "asChild"> & {
  exact?: boolean;
};

export function NavLink({ exact, variant = "plain", ...props }: NavLinkProps) {
  return (
    <BaseLink
      {...props}
      variant={variant}
      as={CurrentLink}
      data-exact={exact}
    />
  );
}
