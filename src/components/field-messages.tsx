import type * as React from "react";
import { cn } from "@/lib";
import { ValidationMessage } from "./field-client";
import { Text } from "./text";

const descriptionIdFor = (id: string) => `${id}-description`;
const errorIdFor = (id: string) => `${id}-error`;

export function fieldDescribedBy(
  id: string,
  description: React.ReactNode,
  existing?: string,
) {
  return [
    existing,
    description ? descriptionIdFor(id) : undefined,
    errorIdFor(id),
  ]
    .filter(Boolean)
    .join(" ");
}

type FieldMessageProps = {
  id: string;
  className?: string;
  children?: React.ReactNode;
};

export function FieldDescription({
  id,
  className,
  children,
}: FieldMessageProps) {
  if (!children) return null;

  return (
    <Text
      id={descriptionIdFor(id)}
      size="xs"
      tone="subtle"
      className={className}
    >
      {children}
    </Text>
  );
}

export function FieldError({ id, className, children }: FieldMessageProps) {
  return (
    <Text
      id={errorIdFor(id)}
      size="xs"
      tone="danger"
      className={cn("empty:hidden", className)}
    >
      {children || <ValidationMessage id={id} />}
    </Text>
  );
}
