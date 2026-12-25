import type * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib";

const iconVariants = cva("inline-block shrink-0 align-middle select-none", {
  variants: {
    variant: {
      stroke: "fill-none stroke-current forced-color-adjust-auto",
      fill: "fill-current stroke-none forced-color-adjust-auto",
      plain: "",
    },
  },
  defaultVariants: { variant: "stroke" },
});

export type IconProps = React.SVGProps<SVGSVGElement> &
  VariantProps<typeof iconVariants> & {
    as?: React.ElementType;
    size?: number | string;
    ref?: React.Ref<SVGSVGElement>;
  };

export function Icon({
  as: Comp = "svg",
  variant = "stroke",
  size = 24,
  viewBox = "0 0 24 24",
  role,
  ref,
  className,
  children,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  ...props
}: IconProps) {
  const isDecorative = !ariaLabel && !ariaLabelledBy && role !== "img";
  const isStroke = variant === "stroke";

  return (
    <Comp
      ref={ref}
      role={isDecorative ? role : (role ?? "img")}
      aria-hidden={isDecorative || undefined}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      focusable="false"
      width={size}
      height={size}
      viewBox={viewBox}
      strokeLinecap={isStroke ? "round" : undefined}
      strokeLinejoin={isStroke ? "round" : undefined}
      strokeWidth={isStroke ? 2 : undefined}
      className={cn(iconVariants({ variant }), className)}
      {...props}
    >
      {children}
    </Comp>
  );
}
