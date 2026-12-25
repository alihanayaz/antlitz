import { Textarea } from "antlitz";
import { RADII, SIZES } from "./shared";

const VARIANTS = ["soft", "outline", "plain"] as const;

export function Variants() {
  return VARIANTS.map((variant) => (
    <Textarea
      key={variant}
      variant={variant}
      aria-label={variant}
      placeholder={variant}
    />
  ));
}

export function Sizes() {
  return SIZES.map((size) => (
    <Textarea key={size} size={size} aria-label={size} placeholder={size} />
  ));
}

export function Radius() {
  return RADII.map((radius) => (
    <Textarea
      key={radius}
      radius={radius}
      aria-label={radius}
      placeholder={radius}
    />
  ));
}

export function States() {
  return (
    <>
      <Textarea aria-label="Disabled" disabled placeholder="Disabled" />
      <Textarea aria-label="Read-only" readOnly defaultValue="Read-only" />
      <Textarea aria-label="Invalid" aria-invalid defaultValue="Invalid" />
    </>
  );
}

export function Height() {
  return (
    <>
      <Textarea aria-label="Growing" defaultValue="Grows with its content." />
      <Textarea
        aria-label="Fixed"
        rows={4}
        className="field-sizing-fixed"
        defaultValue="Fixed to four rows."
      />
    </>
  );
}
