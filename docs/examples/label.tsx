import { Badge, Checkbox, Field, Input, Label, Link } from "antlitz";
import { TONES } from "./shared";

export function Basic() {
  return (
    <>
      <Label htmlFor="email">Email</Label>
      <Input id="email" type="email" placeholder="you@example.com" />
    </>
  );
}

export function Tones() {
  return TONES.map((tone) => (
    <Label key={tone} tone={tone}>
      {tone}
    </Label>
  ));
}

export function Required() {
  return (
    <>
      <Label htmlFor="name" required>
        Full name
      </Label>
      <Input id="name" required />
    </>
  );
}

export function Disabled() {
  return (
    <>
      <Field label="Disabled input">
        <Input disabled defaultValue="Not editable" />
      </Field>
      <Field orientation="horizontal" label="Disabled checkbox">
        <Checkbox disabled />
      </Field>
    </>
  );
}

export function WithLinks() {
  return (
    <Field
      orientation="horizontal"
      label={
        <>
          I accept the <Link href="#">terms of service</Link> and the{" "}
          <Link href="#">privacy policy</Link>
        </>
      }
    >
      <Checkbox required />
    </Field>
  );
}

export function Composition() {
  return (
    <>
      <Label htmlFor="api-key">
        API key
        <Badge size="sm" variant="soft" radius="full">
          Required
        </Badge>
      </Label>
      <Input id="api-key" placeholder="key-…" />
    </>
  );
}
