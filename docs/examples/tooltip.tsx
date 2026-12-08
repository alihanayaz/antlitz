import { Button, Icon, Kbd, Tooltip } from "antlitz";
import { RADII } from "./shared";

const VARIANTS = ["solid", "outline", "soft"] as const;
const SIDES = ["top", "right", "bottom", "left"] as const;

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

export function Describing() {
  return (
    <Tooltip
      content={
        <>
          Save the draft{" "}
          <Kbd variant="plain" className="text-inherit opacity-70">
            ⌘S
          </Kbd>
        </>
      }
    >
      <Button variant="outline">Save</Button>
    </Tooltip>
  );
}

export function Sides() {
  return SIDES.map((side) => (
    <Tooltip key={side} side={side} content={`On the ${side}`}>
      <Button variant="outline">{side}</Button>
    </Tooltip>
  ));
}

export function Variants() {
  return VARIANTS.map((variant) => (
    <Tooltip key={variant} variant={variant} content={`A ${variant} tooltip`}>
      <Button variant="outline">{variant}</Button>
    </Tooltip>
  ));
}

export function Sizes() {
  return (["sm", "md"] as const).map((size) => (
    <Tooltip key={size} size={size} content={`Size ${size}`}>
      <Button variant="outline">{size}</Button>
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
