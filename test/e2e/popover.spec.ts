import {
  expect,
  near,
  rect,
  test,
  withoutScripts,
  type Page,
} from "./fixtures";

test.beforeEach(async ({ page }) => {
  await page.goto("/components/popover");
});

const triggerOf = (page: Page, id: string) =>
  page.locator(`[popovertarget="${id}"]:not([popovertargetaction])`);

test("opens below its trigger and closes on Escape or a click away", async ({
  page,
}) => {
  const trigger = triggerOf(page, "popover-basic");
  const popover = page.locator("#popover-basic");

  await expect(popover).toBeHidden();
  await trigger.click();
  await expect(popover).toBeVisible();

  const t = await rect(trigger);
  const p = await rect(popover);
  near(p.left, t.left);
  near(p.top, t.bottom + 4);

  await page.keyboard.press("Escape");
  await expect(popover).toBeHidden();

  await trigger.click();
  await expect(popover).toBeVisible();
  await page.mouse.click(5, 5);
  await expect(popover).toBeHidden();
});

test("reports the trigger as expanded while open", async ({
  page,
  browserName,
}) => {
  test.skip(browserName !== "chromium", "Reads Chromium's accessibility tree");

  const trigger = triggerOf(page, "popover-basic");
  const session = await page.context().newCDPSession(page);

  const expanded = async () => {
    const { root } = await session.send("DOM.getDocument", { depth: -1 });
    const { nodeId } = await session.send("DOM.querySelector", {
      nodeId: root.nodeId,
      selector: '[popovertarget="popover-basic"]',
    });
    const { nodes } = await session.send("Accessibility.getPartialAXTree", {
      nodeId,
      fetchRelatives: false,
    });
    return nodes[0].properties?.find(
      (property: { name: string }) => property.name === "expanded",
    )?.value.value;
  };

  expect(await expanded()).toBe(false);
  await trigger.click();
  expect(await expanded()).toBe(true);
});

for (const side of ["start", "end", "top", "bottom"] as const) {
  test(`opens on the ${side} side`, async ({ page }) => {
    const trigger = triggerOf(page, `popover-side-${side}`);
    const popover = page.locator(`#popover-side-${side}`);

    await trigger.click();
    await expect(popover).toBeVisible();

    const t = await rect(trigger);
    const p = await rect(popover);
    if (side === "top") near(p.bottom, t.top - 4);
    if (side === "bottom") near(p.top, t.bottom + 4);
    if (side === "start") near(p.right, t.left - 4);
    if (side === "end") near(p.left, t.right + 4);
  });
}

for (const align of ["start", "center", "end"] as const) {
  test(`aligns to the ${align} of its trigger`, async ({ page }) => {
    const trigger = triggerOf(page, `popover-align-${align}`);
    const popover = page.locator(`#popover-align-${align}`);

    await trigger.click();
    await expect(popover).toBeVisible();

    const t = await rect(trigger);
    const p = await rect(popover);
    if (align === "start") near(p.left, t.left);
    if (align === "end") near(p.right, t.right);
    if (align === "center")
      near((p.left + p.right) / 2, (t.left + t.right) / 2);
  });
}

test("flips to the other side when there is no room", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  const trigger = triggerOf(page, "popover-basic");

  await trigger.evaluate((element) => {
    element.style.position = "fixed";
    element.style.bottom = "8px";
    element.style.left = "8px";
  });
  await trigger.click();

  const t = await rect(trigger);
  const p = await rect(page.locator("#popover-basic"));
  near(p.bottom, t.top - 4);
});

test("lets Tab move from the trigger into the open popover", async ({
  page,
  browserName,
}) => {
  const trigger = triggerOf(page, "popover-filters");

  await trigger.click();
  await trigger.focus();
  await page.keyboard.press(browserName === "webkit" ? "Alt+Tab" : "Tab");

  await expect(page.locator("#popover-filters input").first()).toBeFocused();
});

test("closes from a hide button inside it", async ({ page }) => {
  const popover = page.locator("#popover-filters");

  await triggerOf(page, "popover-filters").click();
  await popover.locator('[popovertargetaction="hide"]').click();

  await expect(popover).toBeHidden();
});

test("keeps a manual popover open until it is hidden", async ({ page }) => {
  const popover = page.locator("#popover-manual");

  await page
    .locator('[popovertarget="popover-manual"][popovertargetaction="show"]')
    .click();
  await expect(popover).toBeVisible();

  await page.mouse.click(5, 5);
  await page.keyboard.press("Escape");
  await expect(popover).toBeVisible();

  await page
    .locator('[popovertarget="popover-manual"][popovertargetaction="hide"]')
    .click();
  await expect(popover).toBeHidden();
});

test("stays hidden while closed, also with a layout class", async ({
  page,
}) => {
  await withoutScripts(page);
  const popover = page.locator("#popover-basic");

  await popover.evaluate((element) => element.classList.add("grid"));

  await expect(popover).toBeHidden();
});

for (const [reducedMotion, title] of [
  ["no-preference", "fades in when it opens"],
  ["reduce", "opens without fading when motion is reduced"],
] as const) {
  test(title, async ({ page }) => {
    await page.emulateMedia({ reducedMotion });
    await withoutScripts(page);

    const popover = page.locator("#popover-basic");

    const start = await popover.evaluate((element: HTMLElement) => {
      element.showPopover();
      return getComputedStyle(element).opacity;
    });

    expect(start).toBe(reducedMotion === "reduce" ? "1" : "0");
    await expect(popover).toHaveCSS("opacity", "1");
  });
}
