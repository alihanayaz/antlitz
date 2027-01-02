import {
  expect,
  near,
  pixel,
  rect,
  test,
  withoutScripts,
  type Page,
} from "./fixtures";

test("an accordion opens one disclosure at a time when they share a name", async ({
  page,
}) => {
  await page.goto("/components/accordion");

  const accordion = page.locator("details[name]");
  const first = accordion.nth(0);
  const second = accordion.nth(1);

  await first.locator("summary").click();
  await expect(first).toHaveAttribute("open", "");
  await second.locator("summary").click();
  await expect(second).toHaveAttribute("open", "");
  await expect(first).not.toHaveAttribute("open", "");
});

test("an alert keeps its icon beside the title", async ({ page }) => {
  await page.goto("/components/alert");
  const title = page.locator("main div:has(> svg) > strong");
  const icon = page.locator("main div:has(> strong) > svg");

  near((await rect(icon)).top, (await rect(title)).top);
  expect((await rect(icon)).right).toBeLessThan((await rect(title)).left);
});

test("an avatar keeps a loaded image and drops a broken one", async ({
  page,
}) => {
  await page.goto("/components/avatar");

  const loaded = page.getByRole("img", { name: "Ada Lovelace" }).first();
  const broken = page.getByRole("img", { name: "Grace Hopper" }).first();

  await expect(loaded.locator("img")).toHaveCount(1);
  await expect
    .poll(() =>
      loaded
        .locator("img")
        .evaluate((image: HTMLImageElement) => image.naturalWidth),
    )
    .toBeGreaterThan(0);

  await broken.scrollIntoViewIfNeeded();
  await expect(broken.locator("img")).toHaveCount(0);
  await expect(broken).toHaveText("GH");
});

test("a badge keeps its height in a row that stretches it", async ({
  page,
}) => {
  await page.goto("/components/badge");
  const badge = page.locator("main .not-typeset span", { hasText: /^solid$/ });
  const { top, bottom } = await rect(badge);
  await badge.evaluate((element) => {
    element.parentElement!.style.alignItems = "stretch";
    element.parentElement!.style.height = "10rem";
  });
  const stretched = await rect(badge);

  near(stretched.bottom - stretched.top, bottom - top);
});

test("a breadcrumb shortens a long current crumb instead of wrapping", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/components/breadcrumb");
  await withoutScripts(page);

  const result = await page
    .locator('main nav[aria-label="Breadcrumb"]')
    .first()
    .evaluate((nav) => {
      const row = document.createElement("div");
      row.className = "flex w-full items-center justify-between gap-4";
      const action = document.createElement("button");
      action.className = "shrink-0";
      action.textContent = "Share";
      const copy = nav.cloneNode(true) as HTMLElement;
      row.append(copy, action);
      nav.parentElement!.append(row);

      const lines = (element: Element) =>
        new Set(
          [...element.querySelectorAll("li")].map((li) => {
            const { top, height } = li.getBoundingClientRect();
            return Math.round(top + height / 2);
          }),
        ).size;
      const truncated = (element: Element) => {
        const current = element.querySelector("li:last-child")!;
        return current.scrollWidth > current.clientWidth;
      };

      return {
        lines: lines(nav),
        truncated: truncated(nav),
        rowLines: lines(copy),
        rowTruncated: truncated(copy),
        actionInside:
          action.getBoundingClientRect().right <=
          row.getBoundingClientRect().right + 0.5,
        pageOverflow: document.documentElement.scrollWidth > window.innerWidth,
      };
    });

  expect(result).toEqual({
    lines: 1,
    truncated: true,
    rowLines: 1,
    rowTruncated: true,
    actionInside: true,
    pageOverflow: false,
  });
});

test("a button command toggles an anchored popover", async ({ page }) => {
  await page.goto("/components/button");
  const trigger = page.locator('[commandfor="button-command"]');
  const popover = page.locator("#button-command");

  await trigger.click();
  await expect(popover).toBeVisible();

  const t = await rect(trigger);
  const p = await rect(popover);
  near(p.left, t.left);
  near(p.top, t.bottom + 4);

  await trigger.click();
  await expect(popover).toBeHidden();
});

test("a button keeps the focus while it is loading", async ({ page }) => {
  await page.goto("/demo/sign-in", { waitUntil: "networkidle" });
  const button = page.getByRole("button", { name: "Sign in" });

  await page.getByLabel("Email").fill("ada@example.com");
  await page.getByLabel("Password").fill("password");
  await button.press("Enter");

  await expect(button).toHaveAttribute("aria-busy", "true");
  await expect(button).toBeFocused();
  await expect(page.getByText("The email or the password")).toBeVisible();
  await expect(button).toBeFocused();
});

test("a checkbox lines up with the text of its table row", async ({ page }) => {
  await page.goto("/demo/orders");
  const box = await rect(page.getByLabel("Select order 1046"));
  const row = await rect(page.getByRole("row", { name: "Ada Lovelace" }));
  const offset = (box.top + box.bottom - row.top - row.bottom) / 2;

  expect(Math.abs(offset)).toBeLessThan(2);
});

test("a checkbox's mark follows its state after an indeterminate click", async ({
  page,
}) => {
  await page.goto("/components/checkbox");
  const box = page.getByRole("checkbox", { name: "Indeterminate" });

  const visibleMarks = () =>
    box.evaluate((input) =>
      [...input.parentElement!.querySelectorAll("svg")]
        .filter((svg) => getComputedStyle(svg).opacity === "1")
        .map((svg) => svg.querySelector("path")!.getAttribute("d")),
    );

  await expect.poll(visibleMarks).toEqual(["M5 12h14"]);
  await box.click();
  await expect(box).toBeChecked();
  await expect.poll(visibleMarks).toEqual(["M20 6 9 17l-5-5"]);
});

for (const component of ["code", "kbd"]) {
  test(`${component} keeps one height across variants`, async ({ page }) => {
    await page.goto(`/components/${component}`);

    const heights = await page
      .locator(".not-typeset")
      .filter({ hasText: "export function Variants()" })
      .locator(":scope > div:first-child")
      .locator(component)
      .evaluateAll((elements) =>
        elements.map((element) => element.getBoundingClientRect().height),
      );

    expect(heights).toHaveLength(3);
    expect(new Set(heights).size).toBe(1);
  });
}

test("the marks of a code block line up with their lines", async ({ page }) => {
  await page.goto("/components/code-block");
  const marks = page.locator("main [style*='grid-area']");
  await expect(marks).toHaveCount(3);

  for (const mark of await marks.all()) {
    const { line, box } = await mark.evaluate((element) => {
      const row = Number(element.style.gridRowStart);
      const body = element.parentElement!.parentElement!;
      const text = body.querySelector("pre")!.firstChild!;
      const lines = text.textContent!.split("\n");
      const start = lines.slice(0, row - 1).join("\n").length + 1;
      const range = document.createRange();
      range.setStart(text, start);
      range.setEnd(text, start + lines[row - 1].length);
      return {
        line: range.getBoundingClientRect().toJSON() as DOMRect,
        box: body.getBoundingClientRect().toJSON() as DOMRect,
      };
    });
    const { top, bottom, left, right } = await rect(mark);

    near((top + bottom) / 2, (line.top + line.bottom) / 2);
    near(left, box.left);
    near(right, box.right);
  }
});

test("a code block too wide for its box scrolls from the keyboard", async ({
  page,
  browserName,
}) => {
  await page.goto("/components/dialog");
  await withoutScripts(page);
  const block = page.locator("pre");
  const wide = await block.evaluateAll((elements) =>
    elements.findIndex((element) => element.scrollWidth > element.clientWidth),
  );
  expect(wide).toBeGreaterThan(-1);
  const pre = block.nth(wide);

  await pre.scrollIntoViewIfNeeded();
  await pre.evaluate((element) => {
    const before = document.createElement("button");
    before.textContent = "before";
    element.before(before);
    before.focus();
  });
  await page.keyboard.press(browserName === "webkit" ? "Alt+Tab" : "Tab");
  await expect(pre).toBeFocused();

  if (browserName === "webkit") return;
  await page.keyboard.press("ArrowRight");
  await expect
    .poll(() => pre.evaluate((element) => element.scrollLeft))
    .toBeGreaterThan(0);
});

test("a disclosure's focus ring stays inside its clipped box", async ({
  page,
}) => {
  await page.goto("/components/disclosure");
  const summary = page.locator(".not-typeset summary").first();

  await summary.focus();
  await page.keyboard.press("Shift+Tab");
  await page.keyboard.press("Tab");
  await expect(summary).toBeFocused();

  const ring = await summary.evaluate((element) => {
    const style = getComputedStyle(element);
    return {
      visible: element.matches(":focus-visible"),
      reach: parseFloat(style.outlineOffset) + parseFloat(style.outlineWidth),
    };
  });
  expect(ring.visible).toBe(true);
  expect(ring.reach).toBeLessThanOrEqual(0);
});

for (const [reducedMotion, title] of [
  ["no-preference", "a disclosure grows and fades as it opens and closes"],
  ["reduce", "a disclosure opens and closes at once when motion is reduced"],
] as const) {
  test(title, async ({ page, browserName }) => {
    await page.emulateMedia({ reducedMotion });
    await page.goto("/components/disclosure");
    await withoutScripts(page);
    await page.addStyleTag({
      content: "details::details-content { --tw-duration: 60s }",
    });

    const details = page.locator(".not-typeset details");
    const toggle = async (item: typeof details) => {
      await item.locator("summary").click();
      return item.evaluate((element) => {
        const style = getComputedStyle(element, "::details-content");
        const [box, content] = [element, element.lastElementChild!].map(
          (part) => part.getBoundingClientRect(),
        );
        return {
          full: content.bottom <= box.bottom,
          opacity: Number(style.opacity),
          visible: style.contentVisibility === "visible",
        };
      });
    };

    const opening = await toggle(details.first());
    const closing = await toggle(details.last());

    if (reducedMotion === "reduce") {
      expect(opening).toEqual({ full: true, opacity: 1, visible: true });
      expect(closing.visible).toBe(false);
    } else if (browserName === "firefox") {
      expect(opening.full).toBe(true);
    } else {
      expect(opening.full).toBe(false);
      expect(opening.opacity).toBeLessThan(1);
      expect(closing.visible).toBe(true);
    }
  });
}

test("a link into a closed disclosure opens it and scrolls to the target", async ({
  page,
}) => {
  await page.goto("/components/disclosure");
  const target = page.locator("details").getByText("The lg padding.");

  await target.evaluate((element) => {
    element.id = "target";
    location.hash = "target";
  });
  await expect(target).toBeInViewport();
});

test("a required radio group is marked once, on its legend", async ({
  page,
}) => {
  await page.goto("/components/fieldset");
  const plan = page.getByRole("group", { name: "Plan" });
  const marks = plan.getByText("*", { exact: true }).filter({ visible: true });

  await expect(marks).toHaveCount(1);
  await expect(plan.locator("legend").getByText("*")).toBeVisible();
});

test("an image drops its loading background once it has loaded", async ({
  page,
}) => {
  await page.goto("/components/image");
  const images = page.locator(".not-typeset img");

  await expect(images).not.toHaveCount(0);
  for (const image of await images.all()) {
    await image.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        image.evaluate((element: HTMLImageElement) => ({
          loaded: element.complete && element.naturalWidth > 0,
          background: getComputedStyle(element).backgroundColor,
        })),
      )
      .toEqual({ loaded: true, background: "rgba(0, 0, 0, 0)" });
  }
});

test("every type of input is as tall as a text field", async ({ page }) => {
  await page.goto("/components/input");
  const height = (type: string) =>
    page
      .locator(`main input[type="${type}"]`)
      .first()
      .evaluate((input) => input.getBoundingClientRect().height);

  const text = await height("email");
  for (const type of ["color", "date", "file", "time"]) {
    expect(await height(type), type).toBe(text);
  }
});

test("an input takes clicks on its icon but not on its button", async ({
  page,
}) => {
  await page.goto("/components/input");
  const search = page.locator("main span:has(> input)").first();
  await search.scrollIntoViewIfNeeded();
  const { left, top } = await rect(search.locator("svg"));
  await page.mouse.click(left + 8, top + 8);
  await expect(search.locator("input")).toBeFocused();

  const filter = page.getByLabel("Filter");
  await filter.fill("Reports");
  await page.getByRole("button", { name: "Clear" }).click();
  await expect(filter).toHaveValue("");
});

test("an input keeps its button inside at any width", async ({ page }) => {
  await page.goto("/components/input");
  const filter = page.getByLabel("Filter");
  await filter.evaluate((element) => {
    element.style.width = "8rem";
  });

  near(
    (await rect(page.getByRole("button", { name: "Clear" }))).right,
    (await rect(filter)).right - 4,
  );
});

test("a label dims with its control, not with an option", async ({ page }) => {
  const label = (text: string) => page.locator("label", { hasText: text });

  await page.goto("/components/label");
  await expect(label("Disabled input")).toHaveCSS("opacity", "0.5");
  await expect(label("Disabled checkbox")).toHaveCSS("opacity", "0.5");

  await page.goto("/components/select");
  await expect(label("Country")).toHaveCSS("opacity", "1");
});

test("an external link's arrow stays out of its accessible name", async ({
  page,
  browserName,
}) => {
  await page.goto("/components/link");
  const link = page.locator('.not-typeset a[href^="https://"]').first();

  const arrow = await link.evaluate(
    (element) => getComputedStyle(element, "::after").content,
  );
  expect(arrow).toBe('"\u00a0↗" / ""');

  if (browserName === "chromium") {
    const session = await page.context().newCDPSession(page);
    const { root } = await session.send("DOM.getDocument", { depth: -1 });
    const { nodeId } = await session.send("DOM.querySelector", {
      nodeId: root.nodeId,
      selector: '.not-typeset a[href^="https://"]',
    });
    const { nodes } = await session.send("Accessibility.getPartialAXTree", {
      nodeId,
      fetchRelatives: false,
    });
    expect(nodes[0].name?.value).toBe("External link (opens in new tab)");
  }
});

for (const [component, selector] of [
  ["alert", "main div:has(> svg, > a)"],
  ["label", "main label:has(> a)"],
]) {
  test(`a link in the text of ${component} stays part of the sentence`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await page.goto(`/components/${component}`);

    const gap = await page
      .locator(`${selector}:has(> .link)`)
      .first()
      .evaluate((element) => {
        const link = element.querySelector(":scope > .link")!;
        const range = document.createRange();
        range.selectNodeContents(link.previousSibling!);
        const text = [...range.getClientRects()].at(-1)!;
        const start = link.getClientRects()[0];
        return { x: start.left - text.right, y: start.bottom - text.bottom };
      });

    expect(Math.abs(gap.x)).toBeLessThan(6);
    near(gap.y, 0);
  });
}

test("a nav lines its links up with a button among them", async ({ page }) => {
  await page.goto("/components/nav");
  await withoutScripts(page);

  const middles = await page
    .locator('main nav[aria-label="Main"] ul')
    .first()
    .evaluate((list) => {
      const item = document.createElement("li");
      item.innerHTML =
        '<button style="display: block; height: 40px">More</button>';
      list.append(item);
      return [...list.querySelectorAll("a, button")].map((element) => {
        const { top, bottom } = element.getBoundingClientRect();
        return (top + bottom) / 2;
      });
    });

  for (const middle of middles) near(middle, middles[0]);
});

for (const component of ["nav", "pagination"]) {
  test(`a solid button in a ${component} keeps its colours`, async ({
    page,
  }) => {
    await page.goto(`/components/${component}`);
    await withoutScripts(page);
    const link = page.locator("main .not-typeset nav [aria-current]").first();
    const body = await page.evaluate(() => {
      const { color, backgroundColor } = getComputedStyle(document.body);
      return { color, backgroundColor };
    });

    await link.evaluate((element) => {
      element.setAttribute("class", "bg-primary text-primary-foreground");
    });
    await link.hover();
    await expect(link).toHaveCSS("color", body.backgroundColor);
    await expect(link).toHaveCSS("background-color", body.color);
  });
}

test("a radio's dot stays in the middle in a row that stretches it", async ({
  page,
}) => {
  await page.goto("/components/radio");
  const radio = page.getByRole("radio", { name: "Team" });
  await radio.evaluate((element) => {
    element.closest("label")!.style.alignItems = "stretch";
  });
  const circle = await rect(radio);
  const dot = await rect(radio.locator("xpath=following-sibling::*"));

  near(dot.top - circle.top, circle.bottom - dot.bottom);
  near(dot.left - circle.left, circle.right - dot.right);
});

test("a segmented control picks with a click and moves with the arrow keys", async ({
  page,
  browserName,
}) => {
  await page.goto("/components/segmented-control");
  const view = page.getByRole("radiogroup", { name: "View" });
  const grid = view.getByRole("radio", { name: "Grid" });
  const board = view.getByRole("radio", { name: "Board" });

  await view.getByText("Grid").click();
  await expect(grid).toBeChecked();

  await page
    .locator(".not-typeset", { has: view })
    .getByRole("button", { name: "Copy" })
    .focus();
  await page.keyboard.press(
    browserName === "webkit" ? "Alt+Shift+Tab" : "Shift+Tab",
  );
  await expect(grid).toBeFocused();
  await expect
    .poll(() =>
      grid.evaluate(
        (radio) => getComputedStyle(radio.closest("label")!).outlineStyle,
      ),
    )
    .toBe("solid");
  await page.keyboard.press("ArrowRight");
  await expect(board).toBeChecked();
  await expect(board).toBeFocused();

  const plan = page.getByRole("radiogroup", { name: "Plan" });
  await plan.getByText("Pro").click();
  await plan.getByRole("radio", { name: "Pro" }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(plan.getByRole("radio", { name: "Team" })).not.toBeChecked();
  await expect(plan.getByRole("radio", { name: "Team" })).not.toBeFocused();
});

test("a segmented control lines up with an input and a button", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/components/segmented-control");
  const layout = page.getByRole("radiogroup", { name: "Layout" });
  const toolbar = page.locator(".not-typeset", { has: layout });

  const heights = await Promise.all(
    [
      layout,
      toolbar.getByRole("searchbox"),
      toolbar.getByRole("button", { name: "Upload" }),
    ].map(async (control) => {
      const { top, bottom } = await rect(control);
      return Math.round(bottom - top);
    }),
  );
  expect(new Set(heights).size).toBe(1);
});

test("a select keeps its chevron inside at any width", async ({ page }) => {
  await page.goto("/components/select");
  const select = page.locator("main select").first();
  await select.evaluate((element) => {
    element.style.width = "10rem";
  });

  near(
    (await rect(select.locator("+ svg"))).right,
    (await rect(select)).right - 12,
  );
});

test("a select with a width leaves the rest of its row free", async ({
  page,
}) => {
  await page.goto("/components/select");
  const status = await rect(
    page.locator("main span:has(> select)", { hasText: "Paid" }),
  );
  const button = await rect(page.getByRole("button", { name: "New order" }));
  near(status.right - status.left, 128);
  near(button.left, status.right + 16);
  near(button.top, status.top);

  await page.goto("/components/button-group");
  const code = await rect(page.locator("main span:has(> select)"));
  const number = await rect(page.getByLabel("Number"));
  near(number.left, code.right - 1);
});

test("a skip link appears on focus and moves Tab into the main content", async ({
  page,
  browserName,
}) => {
  const tab = browserName === "webkit" ? "Alt+Tab" : "Tab";
  await page.goto("/components/skip-link");
  const skip = page.getByRole("link", { name: "Skip to content" }).first();

  expect((await skip.boundingBox())!.width).toBeLessThanOrEqual(1);

  await page.keyboard.press(tab);
  await expect(skip).toBeFocused();
  expect((await skip.boundingBox())!.width).toBeGreaterThan(40);

  await page.keyboard.press("Enter");
  await page.keyboard.press(tab);
  expect(
    await page.evaluate(() =>
      document.querySelector("main")!.contains(document.activeElement),
    ),
  ).toBe(true);
});

test("a slider is filled up to its thumb, also after code moves it", async ({
  page,
}) => {
  await page.goto("/components/slider");
  const slider = page.locator("main input[type=range]").first();
  await slider.scrollIntoViewIfNeeded();
  const { left, top, right, bottom } = await rect(slider);
  const isDark = async (part: number) => {
    const x = left + (right - left) * part;
    const color = await pixel(page, x, (top + bottom) / 2);
    return parseInt(color.replace("rgb(", "")) < 128;
  };
  const filled = () => Promise.all([0.1, 0.4, 0.9].map(isDark));

  expect(await filled()).toEqual([true, true, false]);

  await slider.evaluate((element: HTMLInputElement) => {
    element.value = "20";
  });
  await expect.poll(filled).toEqual([true, false, false]);
});

test("a slider is as tall as its thumb", async ({ page }) => {
  await page.goto("/components/slider");

  const heights = await page
    .locator(".not-typeset")
    .filter({ hasText: "export function Sizes()" })
    .locator("input")
    .evaluateAll((sliders) => sliders.map((slider) => slider.clientHeight));

  expect(heights).toEqual([14, 16, 20]);
});

test("a class on a table cell wins over the table's own", async ({ page }) => {
  await page.goto("/components/table");

  await expect(page.getByRole("columnheader", { name: "Price" })).toHaveCSS(
    "text-align",
    "end",
  );
});

test("hidden text in a wide table doesn't widen the page", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto("/components/table");
  await withoutScripts(page);

  const isWider = await page
    .locator("main table", { hasText: "Quarter" })
    .first()
    .evaluate((table) => {
      table.style.width = "800px";
      table.querySelector("th:last-child")!.innerHTML =
        '<span class="sr-only">Actions</span>';
      return document.documentElement.scrollWidth > innerWidth;
    });

  expect(isWider).toBe(false);
});

test("a long address wraps on a phone instead of leaving its box", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 800 });

  for (const [path, selector] of [
    ["alert", "main div:has(> svg) > strong"],
    ["disclosure", "main summary"],
    ["field", 'main [class*="grid"] > label'],
    ["heading", "main h1"],
  ]) {
    await page.goto(`/components/${path}`);
    await withoutScripts(page);

    const isInside = await page
      .locator(selector)
      .first()
      .evaluate((element) => {
        element.firstChild!.textContent =
          "alexandra.konstantinopoulos@accounting.example-company.com";
        const range = document.createRange();
        range.selectNodeContents(element);
        return range.getBoundingClientRect().right <= innerWidth - 16;
      });
    expect(isInside, path).toBe(true);
  }
});

test.describe("in a right-to-left page", () => {
  const setDirection = (page: Page, dir: string) =>
    page.evaluate((value) => {
      document.documentElement.dir = value;
    }, dir);

  test("a select keeps its chevron at the inline end", async ({ page }) => {
    await page.goto("/components/select");
    const select = page
      .locator(".not-typeset > div:first-child select")
      .first();
    const chevron = select.locator("xpath=following-sibling::*[name()='svg']");

    const side = async () => {
      const field = await rect(select);
      const icon = await rect(chevron);
      return icon.left - field.left < field.right - icon.right
        ? "left"
        : "right";
    };

    await expect.poll(side).toBe("right");
    await setDirection(page, "rtl");
    await expect.poll(side).toBe("left");
  });

  test("a slider is never filled past its thumb", async ({ page }) => {
    await page.goto("/components/slider");
    const slider = page.locator("main input[type=range]").first();
    await slider.scrollIntoViewIfNeeded();
    const edge = async (side: "left" | "right") => {
      const box = await rect(slider);
      const x = side === "left" ? box.left + 5 : box.right - 5;
      return pixel(page, x, (box.top + box.bottom) / 2);
    };
    const empty = await edge("right");

    await setDirection(page, "rtl");
    await expect.poll(() => edge("left")).toBe(empty);
  });

  test("a switch thumb travels toward the inline end", async ({ page }) => {
    await page.goto("/components/switch");
    const demo = page.locator(".not-typeset > div:first-child");
    const on = demo.locator('input[role="switch"]:checked').first();
    const off = demo.locator('input[role="switch"]:not(:checked)').first();

    const thumbSide = (input: typeof on) =>
      input.evaluate((element) => {
        const track = element.getBoundingClientRect();
        const thumb = element.nextElementSibling!.getBoundingClientRect();
        return thumb.left + thumb.width / 2 > track.left + track.width / 2
          ? "right"
          : "left";
      });

    expect(await thumbSide(on)).toBe("right");
    expect(await thumbSide(off)).toBe("left");
    await setDirection(page, "rtl");
    await expect.poll(() => thumbSide(on)).toBe("left");
    await expect.poll(() => thumbSide(off)).toBe("right");
  });
});
