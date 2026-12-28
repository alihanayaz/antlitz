import { Button, Link } from "antlitz";

export function Variants() {
  return (
    <>
      <Link href="/components/button">Internal link</Link>
      <Link href="https://example.com">External link</Link>
      <Link href="https://example.com" variant="plain">
        Plain link
      </Link>
    </>
  );
}

export function External() {
  return (
    <>
      <Link href="https://example.com">Opens in a new tab</Link>
      <Link href="https://example.com" target="_self">
        Opens in this tab
      </Link>
    </>
  );
}

export function Composition() {
  return (
    <Button asChild variant="outline">
      <Link href="https://example.com" variant="plain">
        Styled as a button
      </Link>
    </Button>
  );
}
