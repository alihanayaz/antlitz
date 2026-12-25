import { usePathname } from "next/navigation";
import { describe, expect, it, vi } from "vitest";
import { Breadcrumb, List, Nav, Pagination, SkipLink } from "@/components";
import { NavLink } from "@/next";
import { mount, render } from "./helpers";

vi.mock("next/navigation", () => ({ usePathname: vi.fn() }));

describe.each([
  ["List", List],
  ["Nav", Nav],
  ["Pagination", Pagination],
])("%s", (_, Component) => {
  it("keeps focus on a link when another one appears before it", async () => {
    const links = (hasPrevious: boolean) => (
      <Component>
        {hasPrevious && <a href="?page=1">Previous</a>}
        <a href="?page=3">Next</a>
      </Component>
    );
    const { container, rerender, unmount } = await mount(links(false));
    const next = container.querySelector("a")!;

    next.focus();
    await rerender(links(true));

    expect(container.querySelectorAll("a")).toHaveLength(2);
    expect(document.activeElement).toBe(next);
    await unmount();
  });
});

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

describe("NavLink", () => {
  const current = (pathname: string, href: string, exact?: boolean) => {
    vi.mocked(usePathname).mockReturnValue(pathname);
    return render(
      <NavLink href={href} exact={exact}>
        Link
      </NavLink>,
    )
      .querySelector("a")!
      .getAttribute("aria-current");
  };

  it.each([
    ["/blog", "/blog"],
    ["/blog", "/blog/"],
    ["/blog", "/blog?sort=new#top"],
    ["/", "/"],
    ["/%C3%BCber", "/über"],
  ])("on %s, marks a link to %s as the page", (pathname, href) => {
    expect(current(pathname, href)).toBe("page");
    expect(current(pathname, href, true)).toBe("page");
  });

  it.each([
    ["/blog", "/"],
    ["/blogging", "/blog"],
    ["/", "#top"],
    ["/", "?page=2"],
    ["/blog", "https://example.com/blog"],
  ])("on %s, leaves a link to %s unmarked", (pathname, href) => {
    expect(current(pathname, href)).toBeNull();
  });

  it("marks the section of a page, unless it has to be exact", () => {
    expect(current("/blog/first-post", "/blog")).toBe("true");
    expect(current("/blog/first-post", "/blog", true)).toBeNull();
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
