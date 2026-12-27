"use client";

import { useActionState } from "react";
import {
  Button,
  Checkbox,
  Combobox,
  Field,
  Fieldset,
  Input,
  Radio,
  Select,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
} from "antlitz";

export function Basic() {
  return (
    <>
      <Field label="Email">
        <Input type="email" placeholder="you@example.com" />
      </Field>
      <Field label="Display name" description="Shown next to your comments.">
        <Input defaultValue="alihan" />
      </Field>
    </>
  );
}

export function Orientation() {
  return (
    <>
      <Field label="Timezone">
        <Select defaultValue="Europe/Berlin">
          <option>Europe/Berlin</option>
          <option>Asia/Tokyo</option>
        </Select>
      </Field>
      <Field orientation="horizontal" label="Subscribe to updates">
        <Checkbox defaultChecked />
      </Field>
      <Field
        orientation="horizontal"
        label="Public profile"
        description="Anyone can see your activity."
      >
        <Switch />
      </Field>
    </>
  );
}

export function Required() {
  return (
    <>
      <Field label="Full name" description="As it appears on your ID.">
        <Input required defaultValue="Alihan" />
      </Field>
      <Field label="Nickname" description="Optional.">
        <Input />
      </Field>
    </>
  );
}

export function Validation() {
  return (
    <>
      <Field label="Email" error="Enter a valid email address.">
        <Input type="email" defaultValue="not-an-email" />
      </Field>
      <Field
        label="Bio"
        description="A short introduction."
        error="Must be under 200 characters."
      >
        <Textarea defaultValue="…" />
      </Field>
    </>
  );
}

export function BrowserValidation() {
  return (
    <form
      className="flex flex-col items-start gap-6"
      onSubmit={(event) => event.preventDefault()}
    >
      <Field label="Work email" className="w-full">
        <Input type="email" required placeholder="you@example.com" />
      </Field>
      <Fieldset legend="Plan" required>
        <Field orientation="horizontal" label="Personal">
          <Radio name="plan" value="personal" required />
        </Field>
        <Field orientation="horizontal" label="Team">
          <Radio name="plan" value="team" required />
        </Field>
      </Fieldset>
      <Field orientation="horizontal" label="Accept the terms">
        <Checkbox required />
      </Field>
      <Button type="submit">Create account</Button>
    </form>
  );
}

export function HiddenFields() {
  return (
    <form
      className="flex flex-col items-start gap-6"
      onSubmit={(event) => event.preventDefault()}
    >
      <Tabs defaultValue="contact" className="w-full">
        <TabsList aria-label="Order">
          <TabsTrigger value="contact">Contact</TabsTrigger>
          <TabsTrigger value="address">Address</TabsTrigger>
        </TabsList>
        <TabsContent value="contact">
          <Field label="Phone">
            <Input type="tel" />
          </Field>
        </TabsContent>
        <TabsContent value="address">
          <Field label="Street">
            <Input required />
          </Field>
        </TabsContent>
      </Tabs>
      <Button type="submit">Place order</Button>
    </form>
  );
}

export function ServerErrors() {
  async function create(_team: unknown, form: FormData) {
    const name = String(form.get("name"));
    return {
      name,
      country: String(form.get("country")),
      size: String(form.get("size")),
      error: `The name ${name} is already taken.`,
    };
  }

  const [team, action, isPending] = useActionState(create, {
    name: "",
    country: "",
    size: "1 to 10",
    error: "",
  });

  return (
    <form action={action} className="flex flex-col items-start gap-6">
      <Field label="Team name" error={team.error} className="w-full">
        <Input name="name" required defaultValue={team.name} />
      </Field>
      <Field label="Country" className="w-full">
        <Combobox
          name="country"
          items={["Austria", "Germany", "Japan", "Türkiye"]}
          required
          defaultValue={team.country}
        />
      </Field>
      <Field label="Team size" className="w-full">
        <Select key={team.size} name="size" defaultValue={team.size}>
          <option>1 to 10</option>
          <option>11 to 50</option>
          <option>More than 50</option>
        </Select>
      </Field>
      <Button type="submit" loading={isPending}>
        Create team
      </Button>
    </form>
  );
}
