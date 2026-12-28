import { expect, it } from "vitest";
import { Button, type ButtonProps } from "@/components";
import { Image, Link, type ImageProps, type LinkProps } from "@/next";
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

function AppLink(props: LinkProps) {
  return <Link variant="plain" {...props} />;
}

function AppImage(props: ImageProps) {
  return <Image {...props} />;
}

it("lets another component take the props of the Next.js link and image", () => {
  const container = render(
    <AppLink href="/about" prefetch={false}>
      <AppImage
        src={{ src: "/hero.png", width: 1200, height: 800 }}
        alt="Hero"
        priority
      />
    </AppLink>,
  );

  expect(container.querySelector("a")?.getAttribute("href")).toBe("/about");
  expect(container.querySelector("img")?.width).toBe(1200);
});
