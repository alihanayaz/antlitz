import { describe, expect, it } from "vitest";
import { Breadcrumb, Pagination, SkipLink } from "@/components";
import { render } from "./helpers";

describe("Pagination", () => {
  it("wraps each child in a list item and skips empty ones", () => {
    const page: number = 1;
    const container = render(
      <Pagination>
        {page > 1 && <a href="?page=0">Previous</a>}
        <a href="?page=1" aria-current="page">
          1
        </a>
        {null}
        <a href="?page=2">2</a>
      </Pagination>,
    );

    const items = container.querySelectorAll("li");
    expect(items).toHaveLength(2);
    expect([...items].every((item) => item.children.length === 1)).toBe(true);
  });

  it("labels the navigation landmark", () => {
    const nav = render(
      <Pagination label="Results pages">
        <a href="?page=1">1</a>
      </Pagination>,
    ).querySelector("nav");

    expect(nav?.getAttribute("aria-label")).toBe("Results pages");
  });
});

describe("Breadcrumb", () => {
  it("marks the last crumb as the current page", () => {
    const container = render(
      <Breadcrumb>
        <a href="/">Home</a>
        <a href="/docs">Docs</a>
        <a href="/docs/link">Link</a>
      </Breadcrumb>,
    );

    const current = container.querySelectorAll("[aria-current]");
    expect(current).toHaveLength(1);
    expect(current[0].textContent).toBe("Link");
    expect(current[0].getAttribute("aria-current")).toBe("page");
  });

  it("wraps a plain-text last crumb in a span", () => {
    const current = render(
      <Breadcrumb>
        <a href="/">Home</a>
        Settings
      </Breadcrumb>,
    ).querySelector("[aria-current]");

    expect(current?.tagName).toBe("SPAN");
    expect(current?.textContent).toBe("Settings");
  });

  it("hides separators and draws one between each pair", () => {
    const container = render(
      <Breadcrumb separator="/">
        <a href="/">Home</a>
        {false}
        <a href="/docs">Docs</a>
        Page
      </Breadcrumb>,
    );

    const separators = container.querySelectorAll('[aria-hidden="true"]');
    expect(container.querySelectorAll("li")).toHaveLength(3);
    expect(separators).toHaveLength(2);
    expect(separators[0].textContent).toBe("/");
  });
});

describe("SkipLink", () => {
  it("points at #main with English text by default", () => {
    const link = render(<SkipLink />).querySelector("a");

    expect(link?.getAttribute("href")).toBe("#main");
    expect(link?.textContent).toBe("Skip to content");
  });

  it("takes another target and text", () => {
    const link = render(
      <SkipLink href="#results">Zu den Ergebnissen</SkipLink>,
    ).querySelector("a");

    expect(link?.getAttribute("href")).toBe("#results");
    expect(link?.textContent).toBe("Zu den Ergebnissen");
  });
});
