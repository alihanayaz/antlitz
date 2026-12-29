"use client";

import { useState, type SubmitEvent } from "react";
import {
  Button,
  Combobox,
  Dialog,
  Field,
  Text,
  toast,
  type ComboboxItem,
} from "antlitz";
import { RADII, SIZES } from "./shared";

const VARIANTS = ["soft", "outline", "plain"] as const;

const CITIES = [
  "Amsterdam",
  "Athens",
  "Berlin",
  "Dublin",
  "Helsinki",
  "Istanbul",
  "Lisbon",
  "London",
  "Madrid",
  "Oslo",
  "Paris",
  "Rome",
  "Vienna",
  "Zurich",
];

const COUNTRIES: ComboboxItem[] = [
  { value: "at", label: "Austria" },
  { value: "de", label: "Germany" },
  { value: "gb", label: "United Kingdom" },
  { value: "jp", label: "Japan" },
  { value: "tr", label: "Türkiye" },
  { value: "us", label: "United States", disabled: true },
];

export function Basic() {
  return (
    <Field label="City">
      <Combobox items={CITIES} placeholder="Search a city" />
    </Field>
  );
}

export function Variants() {
  return VARIANTS.map((variant) => (
    <Combobox
      key={variant}
      items={CITIES}
      variant={variant}
      aria-label={variant}
      placeholder={variant}
    />
  ));
}

export function Sizes() {
  return SIZES.map((size) => (
    <Combobox
      key={size}
      items={CITIES}
      size={size}
      aria-label={size}
      placeholder={size}
    />
  ));
}

export function Radius() {
  return RADII.map((radius) => (
    <Combobox
      key={radius}
      items={CITIES}
      radius={radius}
      aria-label={radius}
      placeholder={radius}
    />
  ));
}

export function States() {
  return (
    <>
      <Combobox
        items={CITIES}
        defaultValue="Berlin"
        disabled
        aria-label="Disabled"
      />
      <Combobox
        items={CITIES}
        defaultValue="Berlin"
        readOnly
        aria-label="Read-only"
      />
      <Combobox
        items={CITIES}
        defaultValue="Berlin"
        aria-invalid
        aria-label="Invalid"
      />
    </>
  );
}

export function Values() {
  const [country, setCountry] = useState<string | null>("de");

  return (
    <>
      <Field label="Country">
        <Combobox
          items={COUNTRIES}
          value={country}
          emptyLabel="No country has this name"
          onValueChange={setCountry}
        />
      </Field>
      <Text size="sm" tone="subtle">
        The value is {country ?? "empty"}.
      </Text>
    </>
  );
}

export function Multiple() {
  const [cities, setCities] = useState(["Berlin", "Oslo"]);

  return (
    <Field label="Offices" description="Every city where you have a desk.">
      <Combobox
        items={CITIES}
        multiple
        value={cities}
        placeholder="Add a city"
        onValueChange={setCities}
      />
    </Field>
  );
}

export function Form() {
  function send(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    toast(`Delivery to ${form.get("country")}`);
  }

  return (
    <form className="flex flex-col items-start gap-6" onSubmit={send}>
      <Field label="Delivery country" className="w-full">
        <Combobox name="country" items={COUNTRIES} required />
      </Field>
      <div className="flex gap-2">
        <Button type="submit">Send</Button>
        <Button type="reset" variant="outline">
          Reset
        </Button>
      </div>
    </form>
  );
}

export function InDialog() {
  return (
    <>
      <Button
        variant="outline"
        command="show-modal"
        commandFor="combobox-dialog"
      >
        Change city
      </Button>
      <Dialog
        id="combobox-dialog"
        title="Change city"
        actions={
          <Button command="close" commandFor="combobox-dialog">
            Done
          </Button>
        }
      >
        <Field label="New city">
          <Combobox items={CITIES} defaultValue="Lisbon" />
        </Field>
      </Dialog>
    </>
  );
}
