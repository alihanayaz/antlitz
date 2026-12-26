import { Accordion, Disclosure, Text } from "antlitz";
import { BOX_RADII } from "./shared";

const VARIANTS = ["outline", "plain", "flush"] as const;

export function Basic() {
  return (
    <Accordion>
      <Disclosure summary="How long does shipping take?">
        <Text size="sm" tone="muted">
          Orders leave the warehouse within two working days.
        </Text>
      </Disclosure>
      <Disclosure summary="Can I return an item?">
        <Text size="sm" tone="muted">
          Anything unworn can go back within thirty days.
        </Text>
      </Disclosure>
    </Accordion>
  );
}

export function Variants() {
  return VARIANTS.map((variant) => (
    <Accordion key={variant} variant={variant}>
      <Disclosure summary={variant}>The first section.</Disclosure>
      <Disclosure summary={variant}>The second section.</Disclosure>
    </Accordion>
  ));
}

export function Radius() {
  return BOX_RADII.map((radius) => (
    <Accordion key={radius} radius={radius}>
      <Disclosure summary={radius}>The first section.</Disclosure>
      <Disclosure summary={radius}>The second section.</Disclosure>
    </Accordion>
  ));
}

export function OneAtATime() {
  return (
    <Accordion>
      <Disclosure name="faq" summary="Do you ship internationally?">
        <Text size="sm" tone="muted">
          We ship to the EU and the UK.
        </Text>
      </Disclosure>
      <Disclosure name="faq" summary="Can I change my order?">
        <Text size="sm" tone="muted">
          Yes, until it leaves the warehouse.
        </Text>
      </Disclosure>
    </Accordion>
  );
}
