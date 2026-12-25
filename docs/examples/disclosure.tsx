import { Disclosure, Text } from "antlitz";
import { RADII, SIZES } from "./shared";

const VARIANTS = ["soft", "outline", "plain"] as const;

export function Basic() {
  return (
    <Disclosure summary="How long does shipping take?">
      <Text size="sm" tone="muted">
        Orders leave the warehouse within two working days.
      </Text>
    </Disclosure>
  );
}

export function Variants() {
  return VARIANTS.map((variant) => (
    <Disclosure key={variant} variant={variant} summary={variant}>
      The {variant} variant.
    </Disclosure>
  ));
}

export function Sizes() {
  return SIZES.map((size) => (
    <Disclosure key={size} size={size} summary={size}>
      The {size} padding.
    </Disclosure>
  ));
}

export function Radius() {
  return RADII.map((radius) => (
    <Disclosure key={radius} radius={radius} summary={radius}>
      The {radius} radius.
    </Disclosure>
  ));
}

export function Open() {
  return (
    <Disclosure open summary="How do I return an item?">
      <Text size="sm" tone="muted">
        Print the label from your order page and send the item back.
      </Text>
    </Disclosure>
  );
}
