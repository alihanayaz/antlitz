import { Field, Select } from "antlitz";
import { RADII, SIZES } from "./shared";

const VARIANTS = ["soft", "outline", "plain"] as const;

export function Variants() {
  return VARIANTS.map((variant) => (
    <Select key={variant} variant={variant} aria-label={variant}>
      <option>{variant}</option>
    </Select>
  ));
}

export function Sizes() {
  return SIZES.map((size) => (
    <Select key={size} size={size} aria-label={size}>
      <option>{size}</option>
    </Select>
  ));
}

export function Radius() {
  return RADII.map((radius) => (
    <Select key={radius} radius={radius} aria-label={radius}>
      <option>{radius}</option>
    </Select>
  ));
}

export function States() {
  return (
    <>
      <Select disabled aria-label="Disabled">
        <option>Disabled</option>
      </Select>
      <Select aria-invalid aria-label="Invalid">
        <option>Invalid</option>
      </Select>
      <Select multiple aria-label="Multiple" className="h-auto">
        <option>Multiple</option>
        <option>No chevron</option>
      </Select>
    </>
  );
}

export function Composition() {
  return (
    <Field
      label="Timezone"
      description="Used for scheduling."
      className="w-full max-w-xs"
    >
      <Select defaultValue="Europe/Berlin">
        <option>Europe/Berlin</option>
        <option>Asia/Tokyo</option>
      </Select>
    </Field>
  );
}
