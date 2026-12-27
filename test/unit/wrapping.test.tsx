import { expect, it } from "vitest";
import { Button, type ButtonProps } from "@/components";
import { render } from "./helpers";

interface SaveButtonProps extends ButtonProps {
  isDirty: boolean;
}

function SaveButton({ isDirty, variant, ...props }: SaveButtonProps) {
  return <Button variant={variant} disabled={!isDirty} {...props} />;
}

it("lets another component extend the props of a button", () => {
  const button = render(
    <SaveButton isDirty={false} variant="outline" tone="muted">
      Save
    </SaveButton>,
  ).querySelector("button")!;

  expect(button.disabled).toBe(true);
  expect(button.className).toContain("text-foreground-muted");
});
