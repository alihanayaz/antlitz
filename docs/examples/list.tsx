import { Badge, Button, Link, List, Text } from "antlitz";
import { BOX_RADII, SIZES } from "./shared";

const VARIANTS = ["outline", "plain", "flush"] as const;

export function Basic() {
  return (
    <List>
      <Text>Akzidenz-Grotesk</Text>
      <Text>Helvetica</Text>
      <Text>Univers</Text>
    </List>
  );
}

export function Variants() {
  return VARIANTS.map((variant) => (
    <List key={variant} variant={variant}>
      <Text>{variant}</Text>
      <Text>{variant}</Text>
    </List>
  ));
}

export function Sizes() {
  return SIZES.map((size) => (
    <List key={size} size={size}>
      <Text>{size}</Text>
      <Text>{size}</Text>
    </List>
  ));
}

export function Radius() {
  return BOX_RADII.map((radius) => (
    <List key={radius} radius={radius}>
      <Text>{radius}</Text>
      <Text>{radius}</Text>
    </List>
  ));
}

export function Links() {
  return (
    <List>
      <Link
        href="/components/list"
        variant="plain"
        className="flex items-baseline justify-between gap-4"
      >
        Type scales that survive contact with a CMS
        <Text as="span" size="sm" tone="muted" className="shrink-0">
          12 March
        </Text>
      </Link>
      <Link
        href="/components/list"
        variant="plain"
        className="flex items-baseline justify-between gap-4"
      >
        Grids before pixels
        <Text as="span" size="sm" tone="muted" className="shrink-0">
          3 February
        </Text>
      </Link>
    </List>
  );
}

export function Actions() {
  return (
    <List>
      <div className="flex items-center justify-between gap-4">
        <div>
          <Text weight="medium">Ada Lovelace</Text>
          <Text size="sm" tone="muted">
            ada@example.com
          </Text>
        </div>
        <Badge variant="soft">Owner</Badge>
      </div>
      <div className="flex items-center justify-between gap-4">
        <div>
          <Text weight="medium">Grace Hopper</Text>
          <Text size="sm" tone="muted">
            grace@example.com
          </Text>
        </div>
        <Button variant="outline" size="sm" aria-label="Remove Grace Hopper">
          Remove
        </Button>
      </div>
    </List>
  );
}
