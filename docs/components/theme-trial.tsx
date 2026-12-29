"use client";

import { useState } from "react";
import {
  Badge,
  Button,
  Card,
  Checkbox,
  CodeBlock,
  CopyButton,
  Field,
  Heading,
  Input,
  SegmentedControl,
  SegmentedControlItem,
  Slider,
  Switch,
  Text,
} from "antlitz";
import { themeCss, themeDefaults } from "@/lib/theme-css";

const corners = [
  { name: "Square", radius: "0rem" },
  { name: "Small", radius: "0.25rem" },
  { name: "Medium", radius: "0.5rem" },
  { name: "Large", radius: "1rem" },
];

export function ThemeTrial() {
  const [theme, setTheme] = useState(themeDefaults);
  const css = themeCss(theme);

  return (
    <div className="not-typeset my-6">
      <style>
        {css
          .replace(":root", "#theme-trial")
          .replace(".dark", ".dark #theme-trial")}
      </style>
      <div
        id="theme-trial"
        className="flex flex-col gap-8 border border-b-0 border-border p-4 md:p-8"
      >
        <div className="flex flex-wrap gap-x-12 gap-y-6">
          <Field label="Hue" className="w-full max-w-xs">
            <Slider
              max={359}
              value={theme.hue}
              onChange={(event) =>
                setTheme({ ...theme, hue: event.target.valueAsNumber })
              }
            />
          </Field>
          <Field label="Corners">
            <SegmentedControl>
              {corners.map(({ name, radius }) => (
                <SegmentedControlItem
                  key={name}
                  name="theme-corners"
                  checked={radius === theme.radius}
                  onChange={() => setTheme({ ...theme, radius })}
                >
                  {name}
                </SegmentedControlItem>
              ))}
            </SegmentedControl>
          </Field>
        </div>
        <div className="grid items-start gap-4 lg:grid-cols-2">
          <Card className="gap-4">
            <Field label="Email">
              <Input type="email" placeholder="you@example.com" />
            </Field>
            <Field orientation="horizontal" label="Remember me">
              <Checkbox defaultChecked />
            </Field>
            <Field orientation="horizontal" label="Send me the newsletter">
              <Switch defaultChecked />
            </Field>
            <div className="flex flex-wrap gap-2">
              <Button>Sign in</Button>
              <Button variant="outline">Cancel</Button>
            </div>
          </Card>
          <Card variant="solid" className="gap-4">
            <div className="flex items-center justify-between gap-2">
              <Heading as="h3" size="xs">
                Pro
              </Heading>
              <Badge>Popular</Badge>
            </div>
            <Text size="sm" tone="muted">
              For people who publish every week.
            </Text>
            <Button>Choose Pro</Button>
            <Button variant="outline">Compare plans</Button>
          </Card>
        </div>
      </div>
      <CodeBlock action={<CopyButton text={css} />}>
        <code>{css}</code>
      </CodeBlock>
    </div>
  );
}
