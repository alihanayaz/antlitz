import type * as React from "react";
import { cn } from "@/lib";

export const toggleWrapper =
  "relative inline-flex size-fit align-middle has-disabled:opacity-50";

export const toggleBase = cn(
  "peer shrink-0 appearance-none border border-input bg-transparent",
  "transition-colors",
  "checked:border-primary",
  "aria-invalid:border-danger aria-invalid:bg-danger-soft aria-invalid:outline-danger",
  "user-invalid:border-danger user-invalid:bg-danger-soft user-invalid:outline-danger",
  "disabled:cursor-not-allowed",
);

export type ToggleInputProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "size" | "type"
>;
