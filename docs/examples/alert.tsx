import { Alert, Button, Icon, Link } from "antlitz";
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

export function WithTitle() {
  return (
    <Alert
      variant="warning"
      title="Your card expires this month"
      className="max-w-md"
    >
      <Icon size={16}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 8v4M12 16h.01" />
      </Icon>
      Add a new one before 31 January to keep your plan.
    </Alert>
  );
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
    <Alert className="max-w-md items-center">
      <Icon size={16}>
        <path d="M21 12a9 9 0 1 1-2.6-6.4M21 3v5h-5" />
      </Icon>
      <span className="flex-1">A new version is ready.</span>
      <Button size="sm" variant="outline">
        Reload
      </Button>
    </Alert>
  );
}
