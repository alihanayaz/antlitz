"use client";

import { useState } from "react";
import {
  Button,
  Dialog,
  Field,
  Input,
  Menu,
  MenuContent,
  MenuItem,
  MenuTrigger,
  Text,
} from "antlitz";
import { RADII, SIDES, SIZES } from "./shared";

export function Basic() {
  return (
    <>
      <Button variant="danger" command="show-modal" commandFor="dialog-basic">
        Delete project
      </Button>
      <Dialog
        id="dialog-basic"
        title="Delete this project?"
        description="Its pages and settings are removed for everyone. This cannot be undone."
        actions={
          <>
            <Button
              variant="outline"
              command="close"
              commandFor="dialog-basic"
              value="cancel"
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              command="close"
              commandFor="dialog-basic"
              value="delete"
            >
              Delete
            </Button>
          </>
        }
      />
    </>
  );
}

export function Sizes() {
  return SIZES.map((size) => (
    <div key={size}>
      <Button
        variant="outline"
        command="show-modal"
        commandFor={`dialog-size-${size}`}
      >
        {size}
      </Button>
      <Dialog
        id={`dialog-size-${size}`}
        size={size}
        closedby="any"
        title={`Size ${size}`}
        description="Width and padding grow together."
      />
    </div>
  ));
}

export function Sides() {
  return SIDES.map((side) => (
    <div key={side}>
      <Button
        variant="outline"
        command="show-modal"
        commandFor={`dialog-side-${side}`}
      >
        {side}
      </Button>
      <Dialog
        id={`dialog-side-${side}`}
        side={side}
        closedby="any"
        title="Filters"
        description="A panel along one edge of the screen."
        actions={
          <Button command="close" commandFor={`dialog-side-${side}`}>
            Done
          </Button>
        }
      />
    </div>
  ));
}

export function PhoneSheet() {
  return (
    <>
      <Button
        variant="outline"
        command="show-modal"
        commandFor="dialog-phone-sheet"
      >
        Share
      </Button>
      <Dialog
        id="dialog-phone-sheet"
        size="sm"
        closedby="any"
        title="Share this page"
        className="max-sm:mb-0 max-sm:max-w-none max-sm:rounded-b-none max-sm:border-x-0 max-sm:border-b-0"
      >
        <Button variant="outline">Copy link</Button>
        <Button variant="outline">Send by email</Button>
      </Dialog>
    </>
  );
}

export function Radius() {
  return RADII.map((radius) => (
    <div key={radius}>
      <Button
        variant="outline"
        radius={radius}
        command="show-modal"
        commandFor={`dialog-radius-${radius}`}
      >
        {radius}
      </Button>
      <Dialog
        id={`dialog-radius-${radius}`}
        radius={radius}
        closedby="any"
        title={`Radius ${radius}`}
      />
    </div>
  ));
}

export function Form() {
  return (
    <>
      <Button variant="outline" command="show-modal" commandFor="dialog-form">
        Rename project
      </Button>
      <Dialog
        id="dialog-form"
        title="Rename project"
        actions={
          <>
            <Button variant="outline" command="close" commandFor="dialog-form">
              Cancel
            </Button>
            <Button type="submit" form="dialog-form-fields" value="save">
              Save
            </Button>
          </>
        }
      >
        <form id="dialog-form-fields" method="dialog">
          <Field label="Name" description="Shown in the sidebar and in links.">
            <Input name="name" defaultValue="antlitz" required />
          </Field>
        </form>
      </Dialog>
    </>
  );
}

export function LongText() {
  return (
    <>
      <Button
        variant="outline"
        command="show-modal"
        commandFor="dialog-long-text"
      >
        Read the terms
      </Button>
      <Dialog
        id="dialog-long-text"
        title="Terms of use"
        actions={
          <Button command="close" commandFor="dialog-long-text">
            Accept
          </Button>
        }
      >
        <div
          tabIndex={0}
          role="region"
          aria-label="Terms"
          className="flex max-h-[50dvh] flex-col gap-4 overflow-y-auto border-y border-border py-4"
        >
          {Array.from({ length: 8 }, (_, index) => (
            <Text key={index} size="sm">
              {index + 1}. You may use the service for as long as you keep to
              these terms. We may change them, and we tell you a month before we
              do.
            </Text>
          ))}
        </div>
      </Dialog>
    </>
  );
}

export function Dismiss() {
  return (
    <>
      <Button
        variant="outline"
        command="show-modal"
        commandFor="dialog-dismiss"
      >
        Open
      </Button>
      <Dialog
        id="dialog-dismiss"
        closedby="any"
        title="Keyboard shortcuts"
        description="Click anywhere outside this dialog, or press Escape, to close it."
      />
    </>
  );
}

export function State() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Menu>
        <MenuTrigger variant="outline">Project</MenuTrigger>
        <MenuContent>
          <MenuItem onClick={() => setOpen(true)}>Archive</MenuItem>
        </MenuContent>
      </Menu>
      <Dialog
        open={open}
        onOpenChange={setOpen}
        title="Archive this project?"
        description="It moves out of the list. You can bring it back later."
        actions={<Button onClick={() => setOpen(false)}>Archive</Button>}
      />
    </>
  );
}
