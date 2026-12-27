import type * as React from "react";
import { Alert, Badge, Button, Card, Checkbox, Field, Input } from "antlitz";

export function AddedColour() {
  return (
    <>
      <Badge className="bg-pro-soft text-pro-soft-foreground">Pro</Badge>
      <Alert className="bg-pro-soft text-pro-soft-foreground">
        Your Pro plan renews on 3 January.
      </Alert>
    </>
  );
}

export function Corners() {
  return (
    <Card
      style={{ "--radius": "0.5rem" } as React.CSSProperties}
      className="w-full max-w-xs gap-4"
    >
      <Field label="Email">
        <Input type="email" placeholder="you@example.com" />
      </Field>
      <Field orientation="horizontal" label="Remember me">
        <Checkbox defaultChecked />
      </Field>
      <Button>Sign in</Button>
    </Card>
  );
}
