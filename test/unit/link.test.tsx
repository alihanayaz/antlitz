import type { ComponentProps } from "react";
import { describe, expect, it } from "vitest";
import { Link } from "@/index";
import { render } from "./helpers";

function Routed(props: ComponentProps<"a">) {
  return <a data-routed="" {...props} />;
}

const anchor = (container: HTMLElement) => container.querySelector("a")!;

describe("Link", () => {
  it("opens external links in a new tab and says so", () => {
    const a = anchor(render(<Link href="https://example.com">Docs</Link>));

    expect(a.getAttribute("target")).toBe("_blank");
    expect(a.getAttribute("rel")).toBe("noopener noreferrer");
    expect(a.querySelector(".sr-only")?.textContent).toBe(
      " (opens in new tab)",
    );
  });

  it("keeps an explicit target and rel on external links", () => {
    const a = anchor(
      render(
        <Link href="https://example.com" target="_self" rel="me">
          Docs
        </Link>,
      ),
    );

    expect(a.getAttribute("target")).toBe("_self");
    expect(a.getAttribute("rel")).toBe("me");
    expect(a.querySelector(".sr-only")).toBeNull();
  });

  it("appends the referrer parameter to external links only", () => {
    const external = anchor(
      render(
        <Link href="https://example.com/a?b=1" refValue="antlitz">
          Out
        </Link>,
      ),
    );
    const internal = anchor(
      render(
        <Link href="/a" refValue="antlitz">
          In
        </Link>,
      ),
    );

    expect(external.getAttribute("href")).toBe(
      "https://example.com/a?b=1&ref=antlitz",
    );
    expect(internal.getAttribute("href")).toBe("/a");
  });

  it.each(["/docs", "?page=2", "docs/intro", "../up"])(
    "renders the same-origin href %s through the as component",
    (href) => {
      const a = anchor(
        render(
          <Link as={Routed} href={href}>
            Go
          </Link>,
        ),
      );

      expect(a.hasAttribute("data-routed")).toBe(true);
      expect(a.hasAttribute("target")).toBe(false);
    },
  );

  it.each(["#section", "mailto:hi@example.com", "tel:+100"])(
    "keeps %s a plain anchor",
    (href) => {
      const a = anchor(
        render(
          <Link as={Routed} href={href}>
            Go
          </Link>,
        ),
      );

      expect(a.hasAttribute("data-routed")).toBe(false);
      expect(a.getAttribute("href")).toBe(href);
    },
  );

  it("leaves the address to the child when it has none itself", () => {
    const Router = ({ to, href = to }: { to: string; href?: string }) => (
      <a href={href}>Go</a>
    );
    const a = anchor(
      render(
        <Link asChild>
          <Router to="/docs" />
        </Link>,
      ),
    );

    expect(a.getAttribute("href")).toBe("/docs");
  });

  it("drops the new-tab text when a child supplies the element", () => {
    const a = anchor(
      render(
        <Link asChild href="https://example.com">
          <a>Docs</a>
        </Link>,
      ),
    );

    expect(a.querySelector(".sr-only")).toBeNull();
    expect(a.getAttribute("target")).toBe("_blank");
  });
});
