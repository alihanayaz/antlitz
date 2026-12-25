"use client";

import { useState } from "react";
import { Field, Label, Switch, Text } from "antlitz";
import { RADII, SIZES } from "./shared";

export function Basic() {
  return (
    <div className="flex items-center gap-2">
      <Switch id="airplane" defaultChecked />
      <Label htmlFor="airplane">Aeroplane mode</Label>
    </div>
  );
}

export function Sizes() {
  return SIZES.map((size) => (
    <Switch key={size} size={size} defaultChecked aria-label={size} />
  ));
}

export function Radius() {
  return RADII.map((radius) => (
    <Switch key={radius} radius={radius} defaultChecked aria-label={radius} />
  ));
}

export function States() {
  return (
    <>
      <Switch defaultChecked aria-label="On" />
      <Switch aria-label="Off" />
      <Switch disabled aria-label="Disabled" />
      <Switch disabled defaultChecked aria-label="Disabled, on" />
      <Switch aria-invalid aria-label="Invalid" />
      <Switch aria-invalid defaultChecked aria-label="Invalid, on" />
    </>
  );
}

export function Controlled() {
  const [enabled, setEnabled] = useState(false);

  return (
    <>
      <Field orientation="horizontal" label="Email notifications">
        <Switch
          checked={enabled}
          onChange={(event) => setEnabled(event.target.checked)}
        />
      </Field>
      <Text size="sm" tone="subtle">
        Notifications are {enabled ? "on" : "off"}.
      </Text>
    </>
  );
}
