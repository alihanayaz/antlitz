import NextLink, { type LinkProps as NextLinkProps } from "next/link";
import {
  Link as BaseLink,
  type LinkProps as BaseLinkProps,
} from "@/components/link";

export type LinkProps = Omit<BaseLinkProps, "as"> &
  Omit<NextLinkProps, keyof BaseLinkProps | "as">;

export function Link(props: LinkProps) {
  return <BaseLink {...props} as={NextLink} />;
}
