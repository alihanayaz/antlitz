import { describe, expect, it } from "vitest";
import { Alert, Button, Icon, Separator, Spinner } from "@/components";
import { render } from "./helpers";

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
