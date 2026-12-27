import { Button, Icon, Kbd, Link, Text, Tooltip } from "antlitz";
import { RADII, SIDES } from "./shared";

const VARIANTS = ["solid", "soft", "outline"] as const;
const SIZES = ["sm", "md"] as const;

export function Basic() {
  return (
    <Tooltip type="label" content="Copy link">
      <Button variant="outline" size="icon">
        <Icon size={16}>
          <path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7" />
          <path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7" />
        </Icon>
      </Button>
    </Tooltip>
  );
}

export function Description() {
  return (
    <Tooltip
      content={
        <>
          Save the draft{" "}
          <Kbd variant="plain" tone="subtle">
            ⌘S
          </Kbd>
        </>
      }
    >
      <Button variant="outline">Save</Button>
    </Tooltip>
  );
}

export function InText() {
  return (
    <Text>
      Write to{" "}
      <Tooltip content="Answers within a day">
        <Link href="#">our support</Link>
      </Tooltip>{" "}
      when something is missing.
    </Text>
  );
}

export function Variants() {
  return VARIANTS.map((variant) => (
    <Tooltip key={variant} variant={variant} content={`A ${variant} tooltip`}>
      <Button variant="outline">{variant}</Button>
    </Tooltip>
  ));
}

export function Sizes() {
  return SIZES.map((size) => (
    <Tooltip key={size} size={size} content={`Size ${size}`}>
      <Button variant="outline">{size}</Button>
    </Tooltip>
  ));
}

export function Sides() {
  return SIDES.map((side) => (
    <Tooltip key={side} side={side} content={`At the ${side}`}>
      <Button variant="outline">{side}</Button>
    </Tooltip>
  ));
}

export function Radius() {
  return RADII.map((radius) => (
    <Tooltip key={radius} radius={radius} content={`Radius ${radius}`}>
      <Button variant="outline">{radius}</Button>
    </Tooltip>
  ));
}
