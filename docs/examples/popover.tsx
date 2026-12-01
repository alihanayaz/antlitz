import { Button, Checkbox, Field, Fieldset, Popover } from "antlitz";
import { RADII } from "./shared";

const VARIANTS = ["outline", "soft", "solid"] as const;
const SIZES = ["sm", "md", "lg"] as const;
const SIDES = ["top", "right", "bottom", "left"] as const;
const ALIGNS = ["start", "center", "end"] as const;

export function Basic() {
  return (
    <>
      <Button variant="outline" popoverTarget="popover-basic">
        Open
      </Button>
      <Popover id="popover-basic">
        Anchored to the button that opened it.
      </Popover>
    </>
  );
}

export function Sides() {
  return SIDES.map((side) => (
    <div key={side}>
      <Button variant="outline" popoverTarget={`popover-side-${side}`}>
        {side}
      </Button>
      <Popover id={`popover-side-${side}`} side={side}>
        Opens on the {side}.
      </Popover>
    </div>
  ));
}

export function Alignment() {
  return ALIGNS.map((align) => (
    <div key={align}>
      <Button variant="outline" popoverTarget={`popover-align-${align}`}>
        {align}
      </Button>
      <Popover id={`popover-align-${align}`} align={align} className="w-56">
        Aligned to the {align} of its trigger.
      </Popover>
    </div>
  ));
}

export function Variants() {
  return VARIANTS.map((variant) => (
    <div key={variant}>
      <Button variant="outline" popoverTarget={`popover-variant-${variant}`}>
        {variant}
      </Button>
      <Popover id={`popover-variant-${variant}`} variant={variant}>
        A {variant} popover.
      </Popover>
    </div>
  ));
}

export function Sizes() {
  return SIZES.map((size) => (
    <div key={size}>
      <Button variant="outline" popoverTarget={`popover-size-${size}`}>
        {size}
      </Button>
      <Popover id={`popover-size-${size}`} size={size}>
        Padding {size}.
      </Popover>
    </div>
  ));
}

export function Radius() {
  return RADII.map((radius) => (
    <div key={radius}>
      <Button
        variant="outline"
        radius={radius}
        popoverTarget={`popover-radius-${radius}`}
      >
        {radius}
      </Button>
      <Popover id={`popover-radius-${radius}`} radius={radius}>
        Radius {radius}.
      </Popover>
    </div>
  ));
}

export function Composition() {
  return (
    <>
      <Button variant="outline" popoverTarget="popover-filters">
        Filters
      </Button>
      <Popover id="popover-filters" className="w-64">
        <Fieldset legend="Status">
          <Field orientation="horizontal" label="Open">
            <Checkbox name="status" value="open" defaultChecked />
          </Field>
          <Field orientation="horizontal" label="Closed">
            <Checkbox name="status" value="closed" />
          </Field>
        </Fieldset>
        <div className="mt-4 flex justify-end">
          <Button
            size="sm"
            popoverTarget="popover-filters"
            popoverTargetAction="hide"
          >
            Done
          </Button>
        </div>
      </Popover>
    </>
  );
}

export function Manual() {
  return (
    <>
      <Button
        variant="outline"
        popoverTarget="popover-manual"
        popoverTargetAction="show"
      >
        Show
      </Button>
      <Button
        variant="outline"
        popoverTarget="popover-manual"
        popoverTargetAction="hide"
      >
        Hide
      </Button>
      <Popover id="popover-manual" popover="manual" className="w-64">
        Stays open until hidden. Clicking elsewhere or pressing Escape leaves it
        alone.
      </Popover>
    </>
  );
}
