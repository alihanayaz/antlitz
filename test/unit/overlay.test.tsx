import { describe, expect, it } from "vitest";
import { Dialog, Popover } from "@/components";
import { render } from "./helpers";

describe("Dialog", () => {
  it("names and describes itself by its title and description", () => {
    const dialog = render(
      <Dialog id="confirm" title="Delete?" description="This cannot be undone.">
        Body
      </Dialog>,
    ).querySelector("dialog")!;

    const title = dialog.querySelector(
      `#${CSS.escape(dialog.getAttribute("aria-labelledby")!)}`,
    );
    const description = dialog.querySelector(
      `#${CSS.escape(dialog.getAttribute("aria-describedby")!)}`,
    );

    expect(title?.tagName).toBe("H2");
    expect(title?.textContent).toBe("Delete?");
    expect(description?.textContent).toBe("This cannot be undone.");
    expect(dialog.hasAttribute("open")).toBe(false);
  });

  it("keeps a caller's own labelling", () => {
    const dialog = render(
      <Dialog
        title="Delete?"
        description="Gone for good."
        aria-labelledby="external"
        aria-describedby="hint"
      />,
    ).querySelector("dialog")!;

    expect(dialog.getAttribute("aria-labelledby")).toBe("external");
    expect(dialog.getAttribute("aria-describedby")).toMatch(/^hint \S+$/);
  });

  it("leaves labelling off when there is no title", () => {
    const dialog = render(<Dialog>Body</Dialog>).querySelector("dialog")!;

    expect(dialog.hasAttribute("aria-labelledby")).toBe(false);
    expect(dialog.hasAttribute("aria-describedby")).toBe(false);
  });
});

describe("Popover", () => {
  it.each([
    ["bottom", "start", "bottom_span-self-x-end"],
    ["top", "center", "top]"],
    ["right", "end", "right_span-self-y-start"],
  ] as const)(
    "anchors side %s, align %s behind a support check",
    (side, align, area) => {
      const classes = render(
        <Popover id="tip" side={side} align={align}>
          Hi
        </Popover>,
      ).firstElementChild!.className;

      expect(classes).toContain(
        `supports-[position-area:bottom]:[position-area:${area}`,
      );
      expect(classes).toContain("m-auto");
    },
  );
});
