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

export type FieldMessagesProps = {
  id: string;
  description?: React.ReactNode;
  error?: React.ReactNode;
  className?: string;
};

export function FieldMessages({
  id,
  description,
  error,
  className,
}: FieldMessagesProps) {
  return (
    <>
      {description && (
        <Text
          id={descriptionIdFor(id)}
          size="xs"
          tone="subtle"
          className={className}
        >
          {description}
        </Text>
      )}
      <Text
        id={errorIdFor(id)}
        size="xs"
        tone="danger"
        className={cn("empty:hidden", className)}
      >
        {error || <ValidationMessage id={id} />}
      </Text>
    </>
  );
}
