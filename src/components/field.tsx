import * as React from "react";
import { cn } from "@/lib";
import {
  FieldDescription,
  FieldError,
  fieldDescribedBy,
} from "./field-messages";
import { Label } from "./label";

type ControlProps = {
  id?: string;
  required?: boolean;
  "aria-describedby"?: string;
  "aria-invalid"?: React.AriaAttributes["aria-invalid"];
  "aria-required"?: React.AriaAttributes["aria-required"];
};

type FieldLabelProps =
  | { label?: React.ReactNode; orientation?: "vertical" }
  | { label: React.ReactNode; orientation: "horizontal" };

export type FieldProps = Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "children"
> &
  FieldLabelProps & {
    description?: React.ReactNode;
    error?: React.ReactNode;
    ref?: React.Ref<HTMLDivElement>;
    children: React.ReactElement<ControlProps>;
  };

export function Field({
  label,
  description,
  error,
  orientation = "vertical",
  ref,
  className,
  children,
  ...props
}: FieldProps) {
  const generatedId = React.useId();
  const control = React.Children.only(children);
  const id = control.props.id ?? generatedId;
  const isHorizontal = orientation === "horizontal";
  const messageClassName = isHorizontal ? "col-start-2" : undefined;
  const isRequired =
    control.props.required || String(control.props["aria-required"]) === "true";

  const controlElement = React.cloneElement(control, {
    id,
    "aria-describedby": fieldDescribedBy(
      id,
      description,
      control.props["aria-describedby"],
    ),
    "aria-invalid": error ? true : control.props["aria-invalid"],
  });

  return (
    <div
      ref={ref}
      className={cn(
        "group/field",
        isHorizontal
          ? "grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-2 gap-y-0.5"
          : "flex flex-col gap-2",
        className,
      )}
      {...props}
    >
      {isHorizontal && controlElement}
      {label && (
        <Label htmlFor={id} required={isRequired}>
          {label}
        </Label>
      )}
      {!isHorizontal && controlElement}
      <FieldDescription id={id} className={messageClassName}>
        {description}
      </FieldDescription>
      <FieldError id={id} className={messageClassName}>
        {error}
      </FieldError>
    </div>
  );
}
