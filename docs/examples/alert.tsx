import { Alert, Icon, Link, Text } from "antlitz";
import { RADII, SIZES, TONES } from "./shared";

const VARIANTS = [
  "solid",
  "soft",
  "outline",
  "danger",
  "success",
  "warning",
  "info",
  "plain",
] as const;

export function Variants() {
  return VARIANTS.map((variant) => (
    <Alert key={variant} variant={variant}>
      {variant}
    </Alert>
  ));
}

export function Sizes() {
  return SIZES.map((size) => (
    <Alert key={size} size={size}>
      {size}
    </Alert>
  ));
}

export function Radius() {
  return RADII.map((radius) => (
    <Alert key={radius} radius={radius}>
      {radius}
    </Alert>
  ));
}

export function Tones() {
  return TONES.map((tone) => (
    <Alert key={tone} tone={tone}>
      {tone}
    </Alert>
  ));
}

export function WithLink() {
  return (
    <Alert variant="info" className="max-w-md">
      <Icon size={16}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 11v5M12 8h.01" />
      </Icon>
      Your trial ends in three days. <Link href="#">Choose a plan</Link> to keep
      your projects.
    </Alert>
  );
}

export function Composition() {
  return (
    <Alert variant="warning" className="max-w-md">
      <Icon size={16}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 8v4M12 16h.01" />
      </Icon>
      <div className="flex flex-col gap-1">
        <Text as="span" weight="medium">
          Payment method expiring
        </Text>
        <Text as="span" size="sm">
          Update your card before the next billing cycle.
        </Text>
      </div>
    </Alert>
  );
}
