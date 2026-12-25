import { Text } from "antlitz";
import { TONES } from "./shared";

const SIZES = ["xs", "sm", "md", "lg", "xl"] as const;
const WEIGHTS = ["normal", "medium", "semibold"] as const;

export function Sizes() {
  return SIZES.map((size) => (
    <Text key={size} size={size}>
      Text {size}
    </Text>
  ));
}

export function Weights() {
  return WEIGHTS.map((weight) => (
    <Text key={weight} weight={weight}>
      Text {weight}
    </Text>
  ));
}

export function Tones() {
  return ([...TONES, "danger"] as const).map((tone) => (
    <Text key={tone} tone={tone}>
      Text {tone}
    </Text>
  ));
}

export function Elements() {
  return (
    <Text tone="muted">
      Published{" "}
      <Text asChild size="sm">
        <time dateTime="2026-07-15">15 July 2026</time>
      </Text>{" "}
      by{" "}
      <Text as="span" weight="semibold">
        Alihan
      </Text>
      .
    </Text>
  );
}
