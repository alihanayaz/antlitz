import { cva } from "class-variance-authority";
import { fieldBase, fieldVariant, radius } from "./variants";

export const selectVariants = cva([fieldBase, "appearance-none"], {
  variants: {
    variant: fieldVariant,
    size: {
      sm: "py-0.5 ps-2.5 pe-7 md:py-1",
      md: "py-1.5 ps-3 pe-8 md:py-2",
      lg: "py-2.5 ps-3.5 pe-9 md:py-3",
    },
    radius,
  },
  defaultVariants: {
    variant: "outline",
    size: "md",
    radius: "base",
  },
});

export const chevronVariants = cva(
  "pointer-events-none self-center text-foreground-subtle",
  {
    variants: {
      size: {
        sm: "-ms-6 me-2.5 size-3.5",
        md: "-ms-7 me-3 size-4",
        lg: "-ms-7.5 me-3.5 size-4",
      },
    },
    defaultVariants: { size: "md" },
  },
);
