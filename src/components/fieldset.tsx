import * as React from "react";
import { cn } from "@/lib";
import { FieldMessages, fieldDescribedBy } from "./field-messages";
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
        <Label asChild required={required}>
          <legend className="mb-2 group-disabled/fieldset:opacity-50">
            {legend}
          </legend>
        </Label>
      )}
      <div
        className={
          orientation === "horizontal"
            ? "flex flex-wrap gap-x-6 gap-y-2"
            : "flex flex-col gap-2"
        }
      >
        {children}
      </div>
      <FieldMessages
        id={fieldsetId}
        description={description}
        error={error}
        className="mt-2"
      />
    </fieldset>
  );
}
