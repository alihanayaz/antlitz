import { Button, Field, Icon, Input, Select } from "antlitz";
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
      <Select multiple aria-label="Multiple">
        <option>Multiple</option>
        <option>No chevron</option>
      </Select>
    </>
  );
}

export function Width() {
  return (
    <>
      <Input
        type="search"
        aria-label="Search orders"
        placeholder="Search"
        className="w-48"
        start={
          <Icon size={16}>
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </Icon>
        }
      />
      <Select aria-label="Status" className="w-32">
        <option>Open</option>
        <option>Paid</option>
      </Select>
      <Button>New order</Button>
    </>
  );
}

export function Placeholder() {
  return (
    <Field label="Country" className="w-full max-w-xs">
      <Select required defaultValue="">
        <option value="" disabled>
          Choose a country
        </option>
        <option>Austria</option>
        <option>Germany</option>
      </Select>
    </Field>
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
