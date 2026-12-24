import { emulateOlderBrowser, expect, near, rect, test } from "./fixtures";

test.beforeEach(async ({ page }) => {
  await page.goto("/components/menu");
});

const options = (page: import("@playwright/test").Page) => {
  const trigger = page.getByRole("button", { name: "Options" });
  const menu = page.getByRole("menu", { name: "Options" });
  const item = (name: string) => menu.getByRole("menuitem", { name });
  return { trigger, menu, item };
};

const openWithKeyboard = async (
  page: import("@playwright/test").Page,
  trigger: import("@playwright/test").Locator,
  menu: import("@playwright/test").Locator,
  key = "Enter",
) => {
  await expect(async () => {
    if (await menu.isVisible()) await page.keyboard.press("Escape");
    await trigger.scrollIntoViewIfNeeded();
    await trigger.focus();
    await page.keyboard.press(key);
    await expect(menu).toBeVisible({ timeout: 1000 });
    await expect(menu.locator(":focus")).toHaveCount(1, { timeout: 1000 });
  }).toPass();
};

test("opens below its trigger on its first item and reports itself expanded", async ({
  page,
}) => {
  const { trigger, menu, item } = options(page);

  await expect(trigger).toHaveAttribute("aria-haspopup", "menu");
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await openWithKeyboard(page, trigger, menu);

  await expect(item("Rename")).toBeFocused();
  await expect(trigger).toHaveAttribute("aria-expanded", "true");

  const t = await rect(trigger);
  const m = await rect(menu);
  near(m.left, t.left);
  near(m.top, t.bottom + 4);
});

test("moves with the arrow keys, Home, End and typed letters", async ({
  page,
}) => {
  const { trigger, menu, item } = options(page);
  await openWithKeyboard(page, trigger, menu);

  await page.keyboard.press("ArrowDown");
  await expect(item("Duplicate")).toBeFocused();
  await page.keyboard.press("End");
  await expect(item("Delete")).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(item("Rename")).toBeFocused();
  await page.keyboard.press("ArrowUp");
  await expect(item("Delete")).toBeFocused();
  await page.keyboard.press("Home");
  await expect(item("Rename")).toBeFocused();
  await page.keyboard.press("a");
  await expect(item("Archive")).toBeFocused();
});

test("opens on its last item with ArrowUp", async ({ page }) => {
  const { trigger, menu, item } = options(page);
  await openWithKeyboard(page, trigger, menu, "ArrowUp");

  await expect(item("Delete")).toBeFocused();
});

test("closes on Escape and returns focus to the trigger", async ({ page }) => {
  const { trigger, menu } = options(page);
  await openWithKeyboard(page, trigger, menu);

  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(trigger).toBeFocused();
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
});

test("closes when an item is chosen", async ({ page }) => {
  const { trigger, menu } = options(page);
  await openWithKeyboard(page, trigger, menu);

  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(menu).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("closes on Tab", async ({ page }) => {
  const { trigger, menu } = options(page);
  await openWithKeyboard(page, trigger, menu);

  await page.keyboard.press("Tab");
  await expect(menu).toBeHidden();
});

test("passes over a disabled item", async ({ page }) => {
  const trigger = page.getByRole("button", { name: "File" });
  const menu = page.getByRole("menu", { name: "File" });
  await openWithKeyboard(page, trigger, menu);

  await expect(menu.getByRole("menuitem", { name: "Save" })).toHaveAttribute(
    "aria-disabled",
    "true",
  );
  await page.keyboard.press("ArrowDown");
  await expect(menu.getByRole("menuitem", { name: "Export" })).toBeFocused();
});

test("opens and closes on click without invoker commands", async ({ page }) => {
  const { trigger, menu } = options(page);
  await emulateOlderBrowser(page);

  await trigger.click();
  await expect(menu).toBeVisible();
  await trigger.click();
  await expect(menu).toBeHidden();
});
