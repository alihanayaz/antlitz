import { Progress, Text } from "antlitz";
import { RADII, SIZES } from "./shared";

const VARIANTS = ["solid", "danger"] as const;

export function Basic() {
  return <Progress value={40} aria-label="Upload progress" />;
}

export function Variants() {
  return VARIANTS.map((variant) => (
    <Progress key={variant} variant={variant} value={60} aria-label={variant} />
  ));
}

export function Sizes() {
  return SIZES.map((size) => (
    <Progress key={size} size={size} value={60} aria-label={size} />
  ));
}

export function Radius() {
  return RADII.map((radius) => (
    <Progress key={radius} radius={radius} value={60} aria-label={radius} />
  ));
}

export function Scale() {
  return (
    <>
      <Progress value={3} max={4} aria-label="Step 3 of 4" />
      <Text size="sm" tone="subtle">
        Step 3 of 4
      </Text>
    </>
  );
}

export function Meter() {
  return <Progress role="meter" value={62} aria-label="Storage used" />;
}

export function Labelled() {
  return (
    <>
      <Text as="span" id="upload" size="sm">
        Uploading photos
      </Text>
      <Progress value={62} aria-labelledby="upload" />
    </>
  );
}
