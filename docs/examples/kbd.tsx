import { Kbd, Text } from "antlitz";
import { RADII } from "./shared";

const VARIANTS = ["outline", "soft", "plain"] as const;
const SIZES = ["sm", "md", "lg"] as const;
const TONES = ["base", "muted", "subtle"] as const;

export function Basic() {
  return <Kbd>Esc</Kbd>;
}

export function Variants() {
  return VARIANTS.map((variant) => (
    <Kbd key={variant} variant={variant}>
      {variant}
    </Kbd>
  ));
}

export function Sizes() {
  return SIZES.map((size) => (
    <Kbd key={size} size={size}>
      {size}
    </Kbd>
  ));
}

export function Radius() {
  return RADII.map((radius) => (
    <Kbd key={radius} radius={radius}>
      {radius}
    </Kbd>
  ));
}

export function Tones() {
  return TONES.map((tone) => (
    <Kbd key={tone} tone={tone}>
      {tone}
    </Kbd>
  ));
}

export function Combination() {
  return (
    <Text>
      Press{" "}
      <kbd>
        <Kbd>Ctrl</Kbd> + <Kbd>K</Kbd>
      </kbd>{" "}
      to search.
    </Text>
  );
}

export function Symbols() {
  return (
    <Text>
      Press{" "}
      <Kbd>
        <span aria-hidden="true">⌘</span>
        <span className="sr-only">Command</span>
      </Kbd>{" "}
      <Kbd>K</Kbd> to search.
    </Text>
  );
}
