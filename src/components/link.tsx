import type * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "@radix-ui/react-slot";
import { appendRefParam, cn, isExternalLink, isInternalLink } from "@/lib";

const linkVariants = cva("wrap-break-word", {
  variants: {
    variant: {
      default: "link",
      plain: "",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export interface LinkProps
  extends
    React.AnchorHTMLAttributes<HTMLAnchorElement>,
    VariantProps<typeof linkVariants> {
  asChild?: boolean;
  as?: React.ElementType;
  href?: string;
  refValue?: string;
  newTabLabel?: string;
  ref?: React.Ref<HTMLAnchorElement>;
}

export function Link({
  asChild = false,
  as,
  href = "#",
  refValue,
  newTabLabel = "(opens in new tab)",
  children,
  variant,
  target,
  rel,
  ref,
  className,
  ...props
}: LinkProps) {
  const isExternal = isExternalLink(href);
  const classes = cn(
    linkVariants({ variant }),
    isExternal &&
      variant !== "plain" &&
      String.raw`after:content-['\00a0↗'_/_'']`,
    className,
  );

  if (isExternal) {
    const Comp = asChild ? Slot : "a";
    const resolvedTarget = target ?? "_blank";
    return (
      <Comp
        ref={ref}
        href={refValue ? appendRefParam(href, refValue) : href}
        target={resolvedTarget}
        rel={rel ?? "noopener noreferrer"}
        className={classes}
        {...props}
      >
        {asChild || resolvedTarget !== "_blank" ? (
          children
        ) : (
          <>
            {children}
            <span className="sr-only"> {newTabLabel}</span>
          </>
        )}
      </Comp>
    );
  }

  const routable = isInternalLink(href) && !href.startsWith("#");
  const Comp = asChild ? Slot : routable ? (as ?? "a") : "a";
  return (
    <Comp
      ref={ref}
      href={href}
      target={target}
      rel={rel}
      className={classes}
      {...props}
    >
      {children}
    </Comp>
  );
}
