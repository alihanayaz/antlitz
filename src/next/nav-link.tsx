import { Link as BaseLink } from "@/components/link";
import type { LinkProps } from "./link";
import { CurrentLink } from "./nav-link-client";

export type NavLinkProps = Omit<LinkProps, "asChild"> & {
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
