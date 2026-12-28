import * as React from "react";
import { cn } from "@/lib";
import {
  FieldDescription,
  FieldError,
  fieldDescribedBy,
} from "./field-messages";
import { Label } from "./label";

export type FieldsetProps =
  React.FieldsetHTMLAttributes<HTMLFieldSetElement> & {
    legend?: React.ReactNode;
    description?: React.ReactNode;
    error?: React.ReactNode;
    required?: boolean;
    orientation?: "vertical" | "horizontal";
    ref?: React.Ref<HTMLFieldSetElement>;
  };

export function Fieldset({
  legend,
  description,
  error,
  required = false,
  orientation = "vertical",
  id,
  ref,
  className,
  children,
  "aria-describedby": ariaDescribedBy,
  ...props
}: FieldsetProps) {
  const generatedId = React.useId();
  const fieldsetId = id ?? generatedId;

  return (
    <fieldset
      ref={ref}
      id={fieldsetId}
      aria-describedby={fieldDescribedBy(
        fieldsetId,
        description,
        ariaDescribedBy,
      )}
      className={cn("group/fieldset min-w-0", className)}
      {...props}
    >
      {legend && (
        <legend
          className={cn(
            "group-disabled/fieldset:opacity-50",
            description ? "mb-0.5" : "mb-3",
          )}
        >
          <Label asChild required={required}>
            <span>{legend}</span>
          </Label>
        </legend>
      )}
      <FieldDescription id={fieldsetId} className="mb-3">
        {description}
      </FieldDescription>
      <div
        className={
          orientation === "horizontal"
            ? "flex flex-wrap gap-x-6 gap-y-3"
            : "flex flex-col gap-3"
        }
      >
        {children}
      </div>
      <FieldError id={fieldsetId} className="mt-3">
        {error}
      </FieldError>
    </fieldset>
  );
}
