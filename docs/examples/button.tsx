"use client";

import { useState } from "react";
import {
  Button,
  Icon,
  Input,
  Link,
  Menu,
  MenuContent,
  MenuItem,
  MenuTrigger,
  Popover,
} from "antlitz";
import { RADII, SIZES } from "./shared";

const VARIANTS = [
  "solid",
  "soft",
  "outline",
  "ghost",
  "danger",
  "danger-soft",
  "link",
  "plain",
] as const;

export function Variants() {
  return VARIANTS.map((variant) => (
    <Button key={variant} variant={variant}>
      {variant}
    </Button>
  ));
}

export function Sizes() {
  return (
    <>
      <Button size="xs">Extra small</Button>
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </>
  );
}

export function IconSizes() {
  return (["icon-sm", "icon", "icon-lg"] as const).map((size) => (
    <Button key={size} size={size} variant="outline" aria-label="Add">
      <Icon size={16}>
        <path d="M12 5v14M5 12h14" />
      </Icon>
    </Button>
  ));
}

export function Alignment() {
  return SIZES.map((size) => (
    <div key={size} className="flex w-full max-w-md gap-2">
      <Input size={size} placeholder={`Input ${size}`} />
      <Button size={size}>Button</Button>
      <Button
        size={size === "md" ? "icon" : `icon-${size}`}
        variant="outline"
        aria-label="Search"
      >
        <Icon size={16}>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </Icon>
      </Button>
    </div>
  ));
}

export function Radius() {
  return RADII.map((radius) => (
    <Button key={radius} variant="outline" radius={radius}>
      {radius}
    </Button>
  ));
}

export function Tones() {
  return (
    <>
      <Button variant="ghost" tone="base">
        Base
      </Button>
      <Button variant="ghost" tone="muted">
        Muted
      </Button>
      <Button variant="ghost" tone="subtle">
        Subtle
      </Button>
    </>
  );
}

export function States() {
  return (
    <>
      <Button loading>Saving</Button>
      <Button variant="outline" loading>
        Saving
      </Button>
      <Button disabled>Disabled</Button>
      <Button variant="outline" size="icon" aria-label="Loading" loading />
    </>
  );
}

export function Toggles() {
  const [bold, setBold] = useState(true);
  const [italic, setItalic] = useState(false);

  return (
    <>
      <Button
        variant="outline"
        aria-pressed={bold}
        onClick={() => setBold(!bold)}
      >
        Bold
      </Button>
      <Button
        variant="outline"
        aria-pressed={italic}
        onClick={() => setItalic(!italic)}
      >
        Italic
      </Button>
    </>
  );
}

export function Groups() {
  return (
    <>
      <div
        role="group"
        aria-label="History"
        className="flex -space-x-px *:focus-visible:z-10"
      >
        <Button variant="outline">Undo</Button>
        <Button variant="outline">Redo</Button>
      </div>
      <Menu>
        <div role="group" aria-label="Save" className="flex gap-px">
          <Button>Save</Button>
          <MenuTrigger size="icon" aria-label="More ways to save">
            <Icon size={16}>
              <path d="m6 9 6 6 6-6" />
            </Icon>
          </MenuTrigger>
        </div>
        <MenuContent align="end">
          <MenuItem>Save a copy</MenuItem>
          <MenuItem>Save as template</MenuItem>
        </MenuContent>
      </Menu>
    </>
  );
}

export function Composition() {
  return (
    <>
      <Button asChild variant="outline">
        <Link href="/components/link" variant="plain">
          Internal
        </Link>
      </Button>
      <Button asChild>
        <Link href="https://example.com" variant="plain">
          External
        </Link>
      </Button>
    </>
  );
}

export function Commands() {
  return (
    <>
      <Button
        variant="outline"
        command="toggle-popover"
        commandFor="button-command"
      >
        Toggle
      </Button>
      <Popover id="button-command">Opened by an invoker command.</Popover>
    </>
  );
}
