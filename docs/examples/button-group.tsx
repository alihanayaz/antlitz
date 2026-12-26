import {
  Button,
  ButtonGroup,
  Icon,
  Input,
  Menu,
  MenuContent,
  MenuItem,
  MenuTrigger,
} from "antlitz";

const VARIANTS = ["solid", "soft", "outline"] as const;

export function Basic() {
  return (
    <ButtonGroup aria-label="History">
      <Button variant="outline">Undo</Button>
      <Button variant="outline">Redo</Button>
    </ButtonGroup>
  );
}

export function Variants() {
  return VARIANTS.map((variant) => (
    <ButtonGroup key={variant} aria-label={`Text size, ${variant}`}>
      <Button variant={variant}>Smaller</Button>
      <Button variant={variant}>Reset</Button>
      <Button variant={variant}>Larger</Button>
    </ButtonGroup>
  ));
}

export function WithField() {
  return (
    <ButtonGroup aria-label="Newsletter" className="w-full max-w-sm">
      <Input type="email" aria-label="Email" placeholder="you@example.com" />
      <Button>Subscribe</Button>
    </ButtonGroup>
  );
}

export function SplitButton() {
  return (
    <Menu>
      <ButtonGroup aria-label="Save">
        <Button>Save</Button>
        <MenuTrigger size="icon" aria-label="More ways to save">
          <Icon size={16}>
            <path d="m6 9 6 6 6-6" />
          </Icon>
        </MenuTrigger>
      </ButtonGroup>
      <MenuContent align="end">
        <MenuItem>Save a copy</MenuItem>
        <MenuItem>Save as template</MenuItem>
      </MenuContent>
    </Menu>
  );
}
