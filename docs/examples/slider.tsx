import { Field, Slider } from "antlitz";
import { RADII, SIZES } from "./shared";

export function Basic() {
  return (
    <Field label="Volume">
      <Slider defaultValue={60} />
    </Field>
  );
}

export function Sizes() {
  return SIZES.map((size) => (
    <Slider key={size} size={size} defaultValue={50} aria-label={size} />
  ));
}

export function Radius() {
  return RADII.map((radius) => (
    <Slider
      key={radius}
      radius={radius}
      defaultValue={50}
      aria-label={radius}
    />
  ));
}

export function States() {
  return (
    <>
      <Slider defaultValue={40} disabled aria-label="Disabled" />
      <Slider defaultValue={40} aria-invalid aria-label="Invalid" />
    </>
  );
}

export function Steps() {
  return (
    <Slider
      min={0}
      max={50}
      step={10}
      defaultValue={30}
      aria-label="Discount"
    />
  );
}
