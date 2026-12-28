import { act, startTransition, type ReactElement } from "react";
import { describe, expect, it, vi } from "vitest";
import { Dialog, Toaster, Tooltip, toast } from "@/components";
import { mount, render } from "./helpers";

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

  it("doesn't call close, which jsdom lacks, unless it is open", async () => {
    const close = vi.spyOn(HTMLDialogElement.prototype, "close");
    const { unmount } = await mount(<Dialog title="Delete?" />);

    await unmount();

    expect(close).not.toHaveBeenCalled();
    close.mockRestore();
  });

  it("doesn't report a change when a new page removes it while open", async () => {
    const { prototype } = HTMLDialogElement;
    prototype.showModal = function () {
      this.open = true;
    };
    prototype.close = function () {
      this.open = false;
    };
    const onOpenChange = vi.fn();
    const { container, root } = await mount(
      <Dialog open title="Photo" onOpenChange={onOpenChange} />,
    );
    const dialog = container.querySelector("dialog")!;
    expect(dialog.open).toBe(true);

    globalThis.IS_REACT_ACT_ENVIRONMENT = false;
    startTransition(() => root.render(null));
    await vi.waitFor(() => expect(container.innerHTML).toBe(""));
    globalThis.IS_REACT_ACT_ENVIRONMENT = true;

    expect(dialog.open).toBe(false);
    expect(onOpenChange).not.toHaveBeenCalled();
  });
});

describe("toast", () => {
  const titles = (container: HTMLElement) =>
    [...container.querySelectorAll("li")].map((item) => item.textContent);

  it("adds toasts, replaces one in place by id and dismisses them", async () => {
    const { container, unmount } = await mount(<Toaster />);

    await act(async () => {
      toast({ id: "upload", title: "First" });
      toast("Second");
    });
    expect(titles(container)).toEqual(["First", "Second"]);

    await act(async () => {
      toast({ id: "upload", title: "Replaced" });
    });
    expect(titles(container)).toEqual(["Replaced", "Second"]);

    await act(async () => {
      toast.dismiss("upload");
    });
    expect(titles(container)).toEqual(["Second"]);

    await act(async () => {
      toast.dismiss();
    });
    expect(titles(container)).toEqual([]);
    await unmount();
  });

  it("starts the timer again with the duration of a replacement", async () => {
    vi.useFakeTimers();
    const { container, unmount } = await mount(<Toaster />);
    const wait = (ms: number) => act(async () => vi.advanceTimersByTime(ms));

    await act(async () => {
      toast({ id: "save", title: "Saving", duration: Infinity });
    });
    await wait(10_000);
    expect(titles(container)).toEqual(["Saving"]);

    await act(async () => {
      toast({ id: "save", title: "Saved", duration: 1000 });
    });
    await wait(900);
    await act(async () => {
      toast({ id: "save", title: "Saved again", duration: 1000 });
    });
    await wait(900);
    expect(titles(container)).toEqual(["Saved again"]);

    await wait(100);
    expect(titles(container)).toEqual([]);
    await unmount();
    vi.useRealTimers();
  });
});

describe("Tooltip", () => {
  const serverElement = (element: ReactElement) =>
    ({
      $$typeof: Symbol.for("react.lazy"),
      _payload: Object.assign(Promise.resolve(element), {
        status: "fulfilled",
        value: element,
      }),
      _init: (payload: { value: ReactElement }) => payload.value,
    }) as unknown as ReactElement;

  it("describes a trigger that arrives as a lazy server element", async () => {
    const { container, unmount } = await mount(
      <Tooltip content="Copy link">
        {serverElement(<button aria-label="Copy link">C</button>)}
      </Tooltip>,
    );
    const trigger = container.querySelector("button")!;
    const tooltip = container.querySelector('[role="tooltip"]')!;

    expect(trigger.getAttribute("aria-describedby")).toBe(tooltip.id);
    await unmount();
  });

  it("keeps the trigger's own description", async () => {
    const { container, unmount } = await mount(
      <Tooltip content="Saves a draft">
        <button aria-describedby="hint">Save</button>
      </Tooltip>,
    );
    const tooltip = container.querySelector('[role="tooltip"]')!;

    expect(
      container.querySelector("button")!.getAttribute("aria-describedby"),
    ).toBe(`hint ${tooltip.id}`);
    await unmount();
  });
});
