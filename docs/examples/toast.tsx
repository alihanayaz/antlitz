"use client";

import { Button, toast } from "antlitz";

const VARIANTS = ["outline", "danger", "success", "warning", "info"] as const;

export function Basic() {
  return (
    <Button variant="outline" onClick={() => toast("Changes saved")}>
      Save
    </Button>
  );
}

export function Description() {
  return (
    <Button
      variant="outline"
      onClick={() =>
        toast({
          title: "Invitation sent",
          description: "Ada will get an email with a link to join.",
        })
      }
    >
      Invite
    </Button>
  );
}

export function Variants() {
  return VARIANTS.map((variant) => (
    <Button
      key={variant}
      variant="outline"
      onClick={() => toast({ title: `The ${variant} variant`, variant })}
    >
      {variant}
    </Button>
  ));
}

export function Action() {
  return (
    <Button
      variant="outline"
      onClick={() => {
        const id = toast({
          title: "Message archived",
          action: (
            <Button
              variant="outline"
              size="xs"
              onClick={() => toast.dismiss(id)}
            >
              Undo
            </Button>
          ),
        });
      }}
    >
      Archive
    </Button>
  );
}

export function Persistent() {
  return (
    <Button
      variant="outline"
      onClick={() =>
        toast({
          title: "Upload paused",
          description: "It resumes when you are back online.",
          duration: Infinity,
        })
      }
    >
      Pause upload
    </Button>
  );
}

export function Update() {
  return (
    <Button
      variant="outline"
      onClick={() => {
        const id = toast({ title: "Publishing…", duration: Infinity });
        setTimeout(
          () => toast({ id, title: "Post published", variant: "success" }),
          2000,
        );
      }}
    >
      Publish
    </Button>
  );
}
