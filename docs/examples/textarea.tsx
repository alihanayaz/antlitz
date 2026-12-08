import { Textarea } from "antlitz";
import { RADII } from "./shared";

export function Variants() {
  return (
    <>
      <Textarea aria-label="Outline" placeholder="Outline" />
      <Textarea aria-label="Soft" variant="soft" placeholder="Soft" />
      <Textarea aria-label="Plain" variant="plain" placeholder="Plain" />
    </>
  );
}

export function Sizes() {
  return (
    <>
      <Textarea aria-label="Small" size="sm" placeholder="Small" />
      <Textarea aria-label="Medium" size="md" placeholder="Medium" />
      <Textarea aria-label="Large" size="lg" placeholder="Large" />
    </>
  );
}

export function Radius() {
  return RADII.map((radius) => (
    <Textarea
      key={radius}
      aria-label={radius}
      radius={radius}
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

export function Sizing() {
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
