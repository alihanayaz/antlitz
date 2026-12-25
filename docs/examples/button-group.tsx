import {
  Button,
  ButtonGroup,
  Icon,
  Menu,
  MenuContent,
  MenuItem,
  MenuTrigger,
} from "antlitz";

export function Basic() {
  return (
    <ButtonGroup aria-label="History">
      <Button variant="outline">Undo</Button>
      <Button variant="outline">Redo</Button>
    </ButtonGroup>
  );
}

export function Variants() {
  return (
    <>
      <ButtonGroup aria-label="Text size, outline">
        <Button variant="outline">Smaller</Button>
        <Button variant="outline">Reset</Button>
        <Button variant="outline">Larger</Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Text size, soft">
        <Button variant="soft">Smaller</Button>
        <Button variant="soft">Reset</Button>
        <Button variant="soft">Larger</Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Text size, solid">
        <Button>Smaller</Button>
        <Button>Reset</Button>
        <Button>Larger</Button>
      </ButtonGroup>
    </>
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
