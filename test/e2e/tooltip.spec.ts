import { expect, near, rect, test, type Locator, type Page } from "./fixtures";

test.beforeEach(async ({ page }) => {
  await page.goto("/components/tooltip");
});

const basic = (page: Page) => {
  const trigger = page.getByRole("button", { name: "Copy link" }).first();
  const tooltip = page.locator('[popover="hint"]', { hasText: "Copy link" });
  return { trigger, tooltip };
};

const deliversMouseMoves = async (page: Page) => {
  await page.evaluate(() => {
    const state = window as unknown as { moved?: boolean };
    state.moved = false;
    addEventListener("mousemove", () => (state.moved = true), { once: true });
  });
  await page.mouse.move(1, 1);
  await page.mouse.move(20, 20, { steps: 2 });
  return page.evaluate(
    () => (window as unknown as { moved?: boolean }).moved === true,
  );
};

const hoverOpen = async (page: Page, trigger: Locator, tooltip: Locator) => {
  await expect(async () => {
    await page.mouse.move(5, 5);
    await trigger.hover();
    await expect(tooltip).toBeVisible({ timeout: 1000 });
  }).toPass();
};

test("opens above its trigger on hover and closes when the pointer leaves", async ({
  page,
}) => {
  test.skip(
    !(await deliversMouseMoves(page)),
    "This browser build delivers no mouse-move events",
  );
  const { trigger, tooltip } = basic(page);

  await expect(tooltip).toBeHidden();
  await hoverOpen(page, trigger, tooltip);

  const t = await rect(trigger);
  const p = await rect(tooltip);
  near(p.bottom, t.top - 4);
  near(p.left + (p.right - p.left) / 2, t.left + (t.right - t.left) / 2);

  await page.mouse.move(5, 5);
  await expect(tooltip).toBeHidden();
});

test("stays open while the pointer moves onto it", async ({ page }) => {
  test.skip(
    !(await deliversMouseMoves(page)),
    "This browser build delivers no mouse-move events",
  );
  const { trigger, tooltip } = basic(page);

  await hoverOpen(page, trigger, tooltip);

  const box = await rect(tooltip);
  await page.mouse.move(
    box.left + (box.right - box.left) / 2,
    box.top + (box.bottom - box.top) / 2,
    { steps: 4 },
  );
  await page.waitForTimeout(300);
  await expect(tooltip).toBeVisible();
});

test("stays closed after a click that comes before its delay", async ({
  page,
}) => {
  const { trigger, tooltip } = basic(page);

  await trigger.click();
  await page.waitForTimeout(500);

  await expect(tooltip).toBeHidden();
});

test("opens on keyboard focus and closes on Escape", async ({
  page,
  browserName,
}) => {
  const { trigger, tooltip } = basic(page);

  await expect(async () => {
    await page.locator("#usage a").focus();
    await page.keyboard.press(browserName === "webkit" ? "Alt+Tab" : "Tab");
    await expect(trigger).toBeFocused({ timeout: 1000 });
    await expect(tooltip).toBeVisible({ timeout: 1000 });
  }).toPass();
  await expect(page.getByRole("tooltip", { name: "Copy link" })).toHaveCount(0);

  await page.keyboard.press("Escape");
  await expect(tooltip).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("closes on Escape before the dialog around it", async ({ page }) => {
  const { trigger, tooltip } = basic(page);
  const dialog = page.getByRole("dialog");
  await page.waitForLoadState("networkidle");
  await trigger.evaluate((button) => {
    const dialog = document.createElement("dialog");
    const tooltip = button.nextElementSibling!;
    button.before(dialog);
    dialog.append(button, tooltip);
    dialog.showModal();
  });

  await page.keyboard.press("Tab");
  await trigger.focus();
  await expect(tooltip).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(tooltip).toBeHidden();
  await expect(dialog).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("names its trigger as a label and describes it otherwise", async ({
  page,
}) => {
  const { trigger } = basic(page);
  const save = page.getByRole("button", { name: "Save", exact: true });

  await expect(trigger).toHaveAccessibleName("Copy link");
  await expect(trigger).toHaveAccessibleDescription("");
  await expect(save).toHaveAccessibleName("Save");
  await expect(save).toHaveAccessibleDescription("Save the draft ⌘S");
});
