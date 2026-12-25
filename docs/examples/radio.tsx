import { Field, Fieldset, Radio } from "antlitz";
import { RADII, SIZES } from "./shared";

export function Basic() {
  return (
    <Fieldset legend="Notify me about" className="w-full max-w-xs">
      <Field orientation="horizontal" label="All new messages">
        <Radio name="notify" value="all" defaultChecked />
      </Field>
      <Field orientation="horizontal" label="Direct messages only">
        <Radio name="notify" value="direct" />
      </Field>
      <Field orientation="horizontal" label="Nothing">
        <Radio name="notify" value="none" />
      </Field>
    </Fieldset>
  );
}

export function Sizes() {
  return SIZES.map((size) => (
    <Radio key={size} size={size} defaultChecked aria-label={size} />
  ));
}

export function Radius() {
  return RADII.map((radius) => (
    <Radio key={radius} radius={radius} defaultChecked aria-label={radius} />
  ));
}

export function States() {
  return (
    <>
      <Radio name="states" defaultChecked aria-label="Selected" />
      <Radio name="states" aria-label="Unselected" />
      <Radio disabled aria-label="Disabled" />
      <Radio disabled defaultChecked aria-label="Disabled, selected" />
      <Radio aria-invalid aria-label="Invalid" />
      <Radio aria-invalid defaultChecked aria-label="Invalid, selected" />
    </>
  );
}
