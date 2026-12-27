import { Badge, Button, Card, Heading, Link, Text } from "antlitz";
import { BOX_RADII, TONES } from "./shared";

const VARIANTS = ["solid", "soft", "outline", "plain"] as const;
const SIZES = ["none", "sm", "md", "lg"] as const;

export function Variants() {
  return VARIANTS.map((variant) => (
    <Card key={variant} variant={variant} className="w-32">
      {variant}
    </Card>
  ));
}

export function Sizes() {
  return SIZES.map((size) => (
    <Card key={size} size={size} className="w-32">
      {size}
    </Card>
  ));
}

export function Radius() {
  return BOX_RADII.map((radius) => (
    <Card key={radius} radius={radius} className="w-32">
      {radius}
    </Card>
  ));
}

export function Tones() {
  return TONES.map((tone) => (
    <Card key={tone} tone={tone} className="w-32">
      {tone}
    </Card>
  ));
}

export function Solid() {
  return (
    <Card variant="solid" className="w-full max-w-xs gap-4">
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
  );
}

export function Interactive() {
  return (
    <Card asChild interactive className="w-full max-w-xs">
      <Link href="/components/card" variant="plain">
        <Heading as="h3" size="xs">
          One link
        </Heading>
        <Text size="sm" tone="muted">
          The whole card can be clicked.
        </Text>
      </Link>
    </Card>
  );
}

export function Composition() {
  return (
    <Card className="w-full max-w-xs gap-3">
      <div className="flex items-center justify-between gap-2">
        <Heading as="h3" size="xs">
          Starter
        </Heading>
        <Badge size="sm" variant="soft" radius="full">
          Current
        </Badge>
      </div>
      <Text size="sm" tone="muted">
        Everything you need to publish your first site.
      </Text>
      <Button size="sm" variant="outline">
        Manage plan
      </Button>
    </Card>
  );
}
