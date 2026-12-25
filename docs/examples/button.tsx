"use client";

import { useState } from "react";
import { Button, Icon, Input, Link, Popover } from "antlitz";
import { ICON_SIZES, RADII, SIZES, TONES } from "./shared";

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
  return (["xs", ...SIZES] as const).map((size) => (
    <Button key={size} size={size}>
      {size}
    </Button>
  ));
}

export function IconSizes() {
  return ICON_SIZES.map((size) => (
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
  return TONES.map((tone) => (
    <Button key={tone} variant="outline" tone={tone}>
      {tone}
    </Button>
  ));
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
