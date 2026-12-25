import { Heading } from "antlitz";
import { TONES } from "./shared";

const SIZES = ["xs", "sm", "md", "lg", "xl"] as const;
const WEIGHTS = ["medium", "semibold", "bold", "black"] as const;

export function Sizes() {
  return SIZES.map((size) => (
    <Heading key={size} as="h3" size={size}>
      Heading {size}
    </Heading>
  ));
}

export function Weights() {
  return WEIGHTS.map((weight) => (
    <Heading key={weight} as="h3" weight={weight}>
      Heading {weight}
    </Heading>
  ));
}

export function Tones() {
  return TONES.map((tone) => (
    <Heading key={tone} as="h3" tone={tone}>
      Heading {tone}
    </Heading>
  ));
}

export function Semantics() {
  return (
    <>
      <Heading as="h3" size="sm">
        Rendered as h3
      </Heading>
      <Heading asChild size="sm" tone="muted">
        <h4>Wrapping an existing h4</h4>
      </Heading>
    </>
  );
}
