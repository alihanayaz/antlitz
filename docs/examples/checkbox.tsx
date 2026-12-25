import { Checkbox, Field, Fieldset } from "antlitz";
import { RADII, SIZES } from "./shared";

export function Basic() {
  return (
    <Field orientation="horizontal" label="Accept the terms">
      <Checkbox defaultChecked />
    </Field>
  );
}

export function Sizes() {
  return SIZES.map((size) => (
    <Checkbox key={size} size={size} defaultChecked aria-label={size} />
  ));
}

export function Radius() {
  return RADII.map((radius) => (
    <Checkbox key={radius} radius={radius} defaultChecked aria-label={radius} />
  ));
}

export function States() {
  return (
    <>
      <Checkbox aria-label="Unchecked" />
      <Checkbox defaultChecked aria-label="Checked" />
      <Checkbox indeterminate aria-label="Indeterminate" />
      <Checkbox disabled aria-label="Disabled" />
      <Checkbox disabled defaultChecked aria-label="Disabled, checked" />
      <Checkbox aria-invalid aria-label="Invalid" />
      <Checkbox aria-invalid defaultChecked aria-label="Invalid, checked" />
    </>
  );
}

export function Groups() {
  return (
    <Fieldset
      legend="Notify me about"
      error="Select a channel to continue."
      className="w-full max-w-xs"
    >
      <Field orientation="horizontal" label="Email">
        <Checkbox name="channel" value="email" aria-invalid />
      </Field>
      <Field orientation="horizontal" label="SMS">
        <Checkbox name="channel" value="sms" aria-invalid />
      </Field>
    </Fieldset>
  );
}
