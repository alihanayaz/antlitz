import { act } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  Alert,
  Button,
  CopyButton,
  Icon,
  Separator,
  Spinner,
} from "@/components";
import { mount, render } from "./helpers";

describe("Button", () => {
  it("defaults to a non-submitting button", () => {
    const button = render(<Button>Save</Button>).querySelector("button")!;
    expect(button.getAttribute("type")).toBe("button");
  });

  it("disables itself and hides the spinner from assistive technology while loading", () => {
    const button = render(<Button loading>Saving</Button>).querySelector(
      "button",
    )!;
    const spinner = button.querySelector("svg")!;

    expect(button.disabled).toBe(true);
    expect(button.getAttribute("aria-busy")).toBe("true");
    expect(spinner.getAttribute("aria-hidden")).toBe("true");
    expect(spinner.hasAttribute("role")).toBe(false);
    expect(spinner.hasAttribute("aria-label")).toBe(false);
  });

  it("writes invoker command attributes", () => {
    const button = render(
      <Button command="show-modal" commandFor="confirm">
        Open
      </Button>,
    ).querySelector("button")!;

    expect(button.getAttribute("command")).toBe("show-modal");
    expect(button.getAttribute("commandfor")).toBe("confirm");
  });

  it("leaves the disabled attribute off a slotted child", () => {
    const link = render(
      <Button asChild disabled>
        <a href="/x">Go</a>
      </Button>,
    ).querySelector("a")!;

    expect(link.hasAttribute("disabled")).toBe(false);
    expect(link.getAttribute("aria-disabled")).toBe("true");
  });
});

describe("CopyButton", () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("says that it copied until two seconds after the last click", async () => {
    vi.useFakeTimers();
    const writeText = vi
      .spyOn(navigator.clipboard, "writeText")
      .mockResolvedValue();
    const { container, unmount } = await mount(<CopyButton text="antlitz" />);
    const button = container.querySelector("button")!;
    const status = container.querySelector('[role="status"]')!;
    const click = () => act(async () => button.click());
    const wait = (ms: number) => act(async () => vi.advanceTimersByTime(ms));

    await click();
    expect(writeText).toHaveBeenCalledWith("antlitz");
    expect(button.textContent).toBe("Copied");
    expect(status.textContent).toBe("Copied");

    await wait(1500);
    await click();
    await wait(1500);
    expect(button.textContent).toBe("Copied");

    await wait(500);
    expect(button.textContent).toBe("Copy");
    expect(status.textContent).toBe("");

    await unmount();
  });

  it("says so when the browser refuses, in the name of an icon button too", async () => {
    vi.spyOn(navigator.clipboard, "writeText").mockRejectedValue(new Error());
    const { container, unmount } = await mount(
      <CopyButton text="antlitz" size="icon" />,
    );
    const button = container.querySelector("button")!;
    expect(button.getAttribute("aria-label")).toBe("Copy");

    await act(async () => button.click());
    expect(button.getAttribute("aria-label")).toBe("Copy failed");
    expect(container.querySelector('[role="status"]')?.textContent).toBe(
      "Copy failed",
    );

    await unmount();
  });
});

describe("Alert", () => {
  it("has no role until it is asked to be a live region", () => {
    const quiet = render(<Alert>Saved</Alert>).firstElementChild!;
    const polite = render(
      <Alert live="polite">Saved</Alert>,
    ).firstElementChild!;
    const assertive = render(
      <Alert live="assertive">Failed</Alert>,
    ).firstElementChild!;

    expect(quiet.hasAttribute("role")).toBe(false);
    expect(polite.getAttribute("role")).toBe("status");
    expect(assertive.getAttribute("role")).toBe("alert");
  });

  it("lets an explicit role win over live", () => {
    const alert = render(
      <Alert live="assertive" role="note">
        Note
      </Alert>,
    ).firstElementChild!;

    expect(alert.getAttribute("role")).toBe("note");
  });
});

describe("Icon", () => {
  it("is hidden from assistive technology unless labelled", () => {
    const decorative = render(<Icon />).querySelector("svg")!;
    const labelled = render(<Icon aria-label="Search" />).querySelector("svg")!;

    expect(decorative.getAttribute("aria-hidden")).toBe("true");
    expect(labelled.getAttribute("role")).toBe("img");
    expect(labelled.hasAttribute("aria-hidden")).toBe(false);
  });

  it("names a spinner as a status", () => {
    const spinner = render(<Spinner />).querySelector("svg")!;

    expect(spinner.getAttribute("role")).toBe("status");
    expect(spinner.getAttribute("aria-label")).toBe("Loading");
  });
});

describe("Separator", () => {
  it("removes a decorative rule from the accessibility tree", () => {
    const rule = render(<Separator decorative />).querySelector("hr")!;
    const vertical = render(<Separator orientation="vertical" />).querySelector(
      "hr",
    )!;

    expect(rule.getAttribute("role")).toBe("none");
    expect(rule.getAttribute("aria-hidden")).toBe("true");
    expect(vertical.getAttribute("aria-orientation")).toBe("vertical");
  });
});
