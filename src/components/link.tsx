import type * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot, Slottable } from "@radix-ui/react-slot";
import { appendRefParam, cn, isExternalLink, isInternalLink } from "@/lib";

const linkVariants = cva("wrap-break-word", {
  variants: {
    variant: {
      default: "link",
      plain: "",
    },
  },
  defaultVariants: { variant: "default" },
});

export type LinkProps = React.AnchorHTMLAttributes<HTMLAnchorElement> &
  VariantProps<typeof linkVariants> & {
    as?: React.ElementType;
    asChild?: boolean;
    href?: string;
    refValue?: string;
    newTabLabel?: string;
    ref?: React.Ref<HTMLAnchorElement>;
  };

export function Link({
  as = "a",
  asChild = false,
  href = asChild ? undefined : "#",
  refValue,
  newTabLabel = "(opens in new tab)",
  variant,
  target,
  rel,
  ref,
  className,
  children,
  ...props
}: LinkProps) {
  const isExternal = href !== undefined && isExternalLink(href);
  const isRouted =
    href !== undefined && isInternalLink(href) && !href.startsWith("#");
  const Comp = asChild ? Slot : isRouted ? as : "a";
  const resolvedTarget = target ?? (isExternal ? "_blank" : undefined);

  return (
    <Comp
      ref={ref}
      href={isExternal && refValue ? appendRefParam(href, refValue) : href}
      target={resolvedTarget}
      rel={rel ?? (isExternal ? "noopener noreferrer" : undefined)}
      className={cn(
        linkVariants({ variant }),
        isExternal &&
          variant !== "plain" &&
          String.raw`after:content-['\00a0↗'_/_'']`,
        className,
      )}
      {...props}
    >
      <Slottable>{children}</Slottable>
      {isExternal && resolvedTarget === "_blank" && !asChild && (
        <span className="sr-only"> {newTabLabel}</span>
      )}
    </Comp>
  );
}
