import { Button, Icon, Input } from "antlitz";
import { RADII } from "./shared";

export function Variants() {
  return (
    <>
      <Input aria-label="Outline" placeholder="Outline" />
      <Input aria-label="Soft" variant="soft" placeholder="Soft" />
      <Input aria-label="Plain" variant="plain" placeholder="Plain" />
    </>
  );
}

export function Sizes() {
  return (
    <>
      <Input aria-label="Small" size="sm" placeholder="Small" />
      <Input aria-label="Medium" size="md" placeholder="Medium" />
      <Input aria-label="Large" size="lg" placeholder="Large" />
    </>
  );
}

export function Radius() {
  return RADII.map((radius) => (
    <Input
      key={radius}
      aria-label={radius}
      radius={radius}
      placeholder={radius}
    />
  ));
}

export function States() {
  return (
    <>
      <Input aria-label="Disabled" disabled placeholder="Disabled" />
      <Input aria-label="Read-only" readOnly defaultValue="Read-only" />
      <Input aria-label="Invalid" aria-invalid defaultValue="Invalid" />
      <Input
        aria-label="Invalid soft"
        variant="soft"
        aria-invalid
        defaultValue="Invalid soft"
      />
    </>
  );
}

export function Types() {
  return (
    <>
      <Input aria-label="Email" type="email" placeholder="you@example.com" />
      <Input aria-label="Password" type="password" defaultValue="password" />
      <Input aria-label="Search" type="search" placeholder="Search" />
      <Input aria-label="File" type="file" />
      <Input aria-label="Date" type="date" />
      <Input aria-label="Number" type="number" defaultValue="42" />
      <Input aria-label="Colour" type="color" defaultValue="#737373" />
    </>
  );
}

export function Suggestions() {
  return (
    <>
      <Input aria-label="City" list="cities" placeholder="City" />
      <datalist id="cities">
        <option>Lisbon</option>
        <option>London</option>
        <option>Los Angeles</option>
      </datalist>
    </>
  );
}

export function Slots() {
  return (
    <>
      <Input
        aria-label="Search"
        type="search"
        placeholder="Search"
        start={
          <Icon size={16}>
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </Icon>
        }
      />
      <Input
        aria-label="Price in euros"
        inputMode="decimal"
        defaultValue="48.00"
        end="EUR"
        className="pe-12"
      />
      <form>
        <Input
          aria-label="Filter"
          placeholder="Filter"
          end={
            <Button
              type="reset"
              variant="ghost"
              size="icon-sm"
              aria-label="Clear"
            >
              <Icon size={16}>
                <path d="M6 6l12 12M18 6 6 18" />
              </Icon>
            </Button>
          }
        />
      </form>
    </>
  );
}

export function Composition() {
  return (
    <div className="flex w-full max-w-md items-start gap-2">
      <Input aria-label="Search" type="search" placeholder="Search" />
      <Button>Search</Button>
    </div>
  );
}
