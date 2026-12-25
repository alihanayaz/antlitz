import { Badge, Icon, Link } from "antlitz";
import { RADII, SIZES, TONES } from "./shared";

const VARIANTS = [
  "solid",
  "soft",
  "outline",
  "danger",
  "success",
  "warning",
  "info",
  "plain",
] as const;

export function Variants() {
  return VARIANTS.map((variant) => (
    <Badge key={variant} variant={variant}>
      {variant}
    </Badge>
  ));
}

export function Sizes() {
  return SIZES.map((size) => (
    <Badge key={size} size={size}>
      {size}
    </Badge>
  ));
}

export function Radius() {
  return RADII.map((radius) => (
    <Badge key={radius} variant="outline" radius={radius}>
      {radius}
    </Badge>
  ));
}

export function Tones() {
  return TONES.map((tone) => (
    <Badge key={tone} variant="outline" tone={tone}>
      {tone}
    </Badge>
  ));
}

export function Composition() {
  return (
    <>
      <Badge variant="soft" radius="full">
        <Icon size={12}>
          <path d="M20 6 9 17l-5-5" />
        </Icon>
        Verified
      </Badge>
      <Badge asChild variant="outline">
        <Link href="/components/link" variant="plain">
          Linked badge
        </Link>
      </Badge>
    </>
  );
}
