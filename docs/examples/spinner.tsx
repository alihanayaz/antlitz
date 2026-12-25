import { Button, Spinner } from "antlitz";

export function Basic() {
  return (
    <>
      <Button loading>Saving</Button>
      <Button variant="outline" size="icon" aria-label="Loading" loading />
      <Spinner size={20} className="text-foreground-subtle" />
    </>
  );
}

export function Sizes() {
  return [16, 24, 32].map((size) => <Spinner key={size} size={size} />);
}
