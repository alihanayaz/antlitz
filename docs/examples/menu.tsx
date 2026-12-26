"use client";

import { useState } from "react";
import {
  Button,
  Dialog,
  Field,
  Icon,
  Input,
  Menu,
  MenuContent,
  MenuItem,
  MenuSeparator,
  MenuTrigger,
} from "antlitz";

export function Basic() {
  return (
    <Menu>
      <MenuTrigger variant="outline">Options</MenuTrigger>
      <MenuContent>
        <MenuItem>Rename</MenuItem>
        <MenuItem>Duplicate</MenuItem>
        <MenuItem>Archive</MenuItem>
        <MenuSeparator />
        <MenuItem variant="danger">Delete</MenuItem>
      </MenuContent>
    </Menu>
  );
}

export function Placement() {
  return (
    <Menu>
      <MenuTrigger variant="outline">Opens upward</MenuTrigger>
      <MenuContent side="top" align="end">
        <MenuItem>First</MenuItem>
        <MenuItem>Second</MenuItem>
      </MenuContent>
    </Menu>
  );
}

export function Disabled() {
  return (
    <Menu>
      <MenuTrigger variant="outline">File</MenuTrigger>
      <MenuContent>
        <MenuItem>New</MenuItem>
        <MenuItem disabled>Save</MenuItem>
        <MenuItem>Export</MenuItem>
      </MenuContent>
    </Menu>
  );
}

export function Icons() {
  return (
    <Menu>
      <MenuTrigger variant="outline" size="icon" aria-label="More actions">
        <Icon size={16}>
          <circle cx="12" cy="5" r="1" />
          <circle cx="12" cy="12" r="1" />
          <circle cx="12" cy="19" r="1" />
        </Icon>
      </MenuTrigger>
      <MenuContent>
        <MenuItem>
          <Icon>
            <path d="M12 20h9" />
            <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
          </Icon>
          Edit
        </MenuItem>
        <MenuItem>
          <Icon>
            <rect width="14" height="14" x="8" y="8" />
            <path d="M4 16V4h12" />
          </Icon>
          Copy
        </MenuItem>
      </MenuContent>
    </Menu>
  );
}

export function Choices() {
  const [order, setOrder] = useState("newest");
  const [hasDrafts, setHasDrafts] = useState(true);

  return (
    <Menu>
      <MenuTrigger variant="outline">View</MenuTrigger>
      <MenuContent>
        <MenuItem
          checked={order === "newest"}
          onClick={() => setOrder("newest")}
        >
          Newest first
        </MenuItem>
        <MenuItem
          checked={order === "oldest"}
          onClick={() => setOrder("oldest")}
        >
          Oldest first
        </MenuItem>
        <MenuSeparator />
        <MenuItem
          role="menuitemcheckbox"
          checked={hasDrafts}
          onClick={() => setHasDrafts(!hasDrafts)}
        >
          Show drafts
        </MenuItem>
      </MenuContent>
    </Menu>
  );
}

export function OpenDialog() {
  return (
    <>
      <Menu>
        <MenuTrigger variant="outline">Project</MenuTrigger>
        <MenuContent>
          <MenuItem command="show-modal" commandFor="rename-project">
            Rename
          </MenuItem>
          <MenuItem>Duplicate</MenuItem>
        </MenuContent>
      </Menu>
      <Dialog
        id="rename-project"
        title="Rename project"
        actions={
          <Button command="close" commandFor="rename-project">
            Done
          </Button>
        }
      >
        <Field label="Name">
          <Input defaultValue="Website" />
        </Field>
      </Dialog>
    </>
  );
}

export function Links() {
  return (
    <Menu>
      <MenuTrigger variant="outline">Help</MenuTrigger>
      <MenuContent>
        <MenuItem asChild>
          <a href="/">Documentation</a>
        </MenuItem>
        <MenuItem asChild>
          <a href="https://github.com/alihanayaz/antlitz">Source code</a>
        </MenuItem>
      </MenuContent>
    </Menu>
  );
}
