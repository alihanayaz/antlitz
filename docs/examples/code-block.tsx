import { CodeBlock, CopyButton } from "antlitz";
import { RADII, SIZES } from "./shared";

const VARIANTS = ["soft", "outline", "plain"] as const;

const SOURCE = `export function Save() {
  return <Button>Save</Button>;
}`;

const CHANGE = `export function Save() {
  return <Button>Save</Button>;
  return <Button loading={isPending}>Save</Button>;
}`;

export function Basic() {
  return <CodeBlock>{SOURCE}</CodeBlock>;
}

export function Variants() {
  return VARIANTS.map((variant) => (
    <CodeBlock key={variant} variant={variant} title={variant}>
      {SOURCE}
    </CodeBlock>
  ));
}

export function Sizes() {
  return SIZES.map((size) => (
    <CodeBlock key={size} size={size} title={size}>
      {SOURCE}
    </CodeBlock>
  ));
}

export function Radius() {
  return RADII.map((radius) => (
    <CodeBlock key={radius} radius={radius} title={radius}>
      {SOURCE}
    </CodeBlock>
  ));
}

export function Title() {
  return <CodeBlock title="save.tsx">{SOURCE}</CodeBlock>;
}

export function Action() {
  return (
    <CodeBlock title="save.tsx" action={<CopyButton text={SOURCE} />}>
      {SOURCE}
    </CodeBlock>
  );
}

export function LineNumbers() {
  return (
    <CodeBlock title="save.tsx" lineNumbers>
      {SOURCE}
    </CodeBlock>
  );
}

export function HighlightedLines() {
  return (
    <CodeBlock title="save.tsx" highlightedLines={[2]}>
      {SOURCE}
    </CodeBlock>
  );
}

export function ChangedLines() {
  return (
    <CodeBlock title="save.tsx" lineNumbers removedLines={[2]} addedLines={[3]}>
      {CHANGE}
    </CodeBlock>
  );
}

export function Highlighted() {
  return (
    <CodeBlock title="save.tsx">
      <code>
        <span className="text-info-soft-foreground">export</span>
        <span> function </span>
        <span className="text-success-soft-foreground">Save</span>
        <span>() &#123; ... &#125;</span>
      </code>
    </CodeBlock>
  );
}
