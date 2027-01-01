import {
  emulateOlderBrowser,
  expect,
  near,
  rect,
  test,
  type Locator,
  type Page,
} from "./fixtures";

test.beforeEach(async ({ page }) => {
  await page.goto("/components/menu");
});

const options = (page: Page) => {
  const trigger = page.getByRole("button", { name: "Options" });
  const menu = page.getByRole("menu", { name: "Options" });
  const item = (name: string) => menu.getByRole("menuitem", { name });
  return { trigger, menu, item };
};

const openWithKeyboard = async (
  page: Page,
  trigger: Locator,
  menu: Locator,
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

test("scrolls when it is taller than the screen", async ({ page }) => {
  await page.setViewportSize({ width: 800, height: 90 });
  const { trigger, menu } = options(page);

  await openWithKeyboard(page, trigger, menu, "ArrowUp");
  const { top, bottom } = await rect(menu);
  expect(bottom - top).toBeLessThan(90);
  await expect(menu.getByRole("menuitem").last()).toBeInViewport({ ratio: 1 });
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

test("opens a dialog, which gives the focus back to the trigger", async ({
  page,
}) => {
  const trigger = page.getByRole("button", { name: "Project" });
  const menu = page.getByRole("menu", { name: "Project" });
  const dialog = page.getByRole("dialog", { name: "Rename project" });
  await openWithKeyboard(page, trigger, menu);

  await page.keyboard.press("Enter");
  await expect(dialog).toBeVisible();
  await expect(menu).toBeHidden();

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("moves between choices and ticks the chosen one", async ({ page }) => {
  const trigger = page.getByRole("button", { name: "View" });
  const menu = page.getByRole("menu", { name: "View" });
  const choice = (name: string) => menu.getByRole("menuitemradio", { name });
  await openWithKeyboard(page, trigger, menu);

  await expect(choice("Newest first")).toBeFocused();
  await expect(choice("Newest first")).toBeChecked();
  await page.keyboard.press("ArrowDown");
  await expect(choice("Oldest first")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(menu).toBeHidden();

  await openWithKeyboard(page, trigger, menu, "ArrowUp");
  await expect(choice("Newest first")).not.toBeChecked();
  await expect(choice("Oldest first")).toBeChecked();
  await expect(
    menu.getByRole("menuitemcheckbox", { name: "Show drafts" }),
  ).toBeFocused();
});

test("opens and closes on click without invoker commands", async ({ page }) => {
  const { trigger, menu } = options(page);
  await emulateOlderBrowser(page);

  await trigger.click();
  await expect(menu).toBeVisible();
  await trigger.click();
  await expect(menu).toBeHidden();
});
