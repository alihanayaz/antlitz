import { Card, Field, Fieldset, Radio, Text } from "antlitz";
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

export function Cards() {
  return (
    <Fieldset legend="Plan" className="w-full max-w-sm">
      {[
        { plan: "Personal", price: "Free, for one person" },
        { plan: "Team", price: "€12 a month for each person" },
      ].map(({ plan, price }) => (
        <Card
          key={plan}
          asChild
          interactive
          size="sm"
          className="flex-row items-center gap-4 has-checked:border-primary"
        >
          <label>
            <Radio name="plan" value={plan} defaultChecked={plan === "Team"} />
            <span className="flex flex-col gap-1">
              <Text as="span" size="sm" weight="medium">
                {plan}
              </Text>
              <Text as="span" size="sm" tone="muted">
                {price}
              </Text>
            </span>
          </label>
        </Card>
      ))}
    </Fieldset>
  );
}
