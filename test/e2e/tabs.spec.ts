import { expect, near, rect, test, withoutScripts } from "./fixtures";

test.beforeEach(async ({ page }) => {
  await page.goto("/components/tabs");
});

const settings = (page: import("@playwright/test").Page) =>
  page.getByRole("tablist", { name: "Settings" });

test("links each tab to the panel it shows", async ({ page }) => {
  const account = settings(page).getByRole("tab", { name: "Account" });
  const panel = page.getByRole("tabpanel", { name: "Account" });

  await expect(account).toHaveAttribute("aria-selected", "true");
  await expect(panel).toBeVisible();
  await expect(account).toHaveAttribute(
    "aria-controls",
    (await panel.getAttribute("id"))!,
  );
  await expect(page.getByRole("tabpanel", { name: "Password" })).toBeHidden();
});

test("switches panels on click", async ({ page }) => {
  await expect(async () => {
    await settings(page).getByRole("tab", { name: "Password" }).click();
    await expect(page.getByRole("tabpanel", { name: "Password" })).toBeVisible({
      timeout: 1000,
    });
  }).toPass();
  await expect(page.getByRole("tabpanel", { name: "Account" })).toBeHidden();
});

test("moves and selects with the arrow keys, Home and End", async ({
  page,
}) => {
  const list = settings(page);
  const tab = (name: string) => list.getByRole("tab", { name });

  await expect(async () => {
    await tab("Account").focus();
    await page.keyboard.press("ArrowRight");
    await expect(tab("Password")).toBeFocused({ timeout: 1000 });
  }).toPass();
  await expect(tab("Password")).toHaveAttribute("aria-selected", "true");

  await page.keyboard.press("End");
  await expect(tab("Billing")).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(tab("Account")).toBeFocused();
  await page.keyboard.press("ArrowLeft");
  await expect(tab("Billing")).toBeFocused();
  await page.keyboard.press("Home");
  await expect(tab("Account")).toBeFocused();
  await expect(tab("Account")).toHaveAttribute("aria-selected", "true");

  await expect(tab("Account")).toHaveAttribute("tabindex", "0");
  await expect(tab("Password")).toHaveAttribute("tabindex", "-1");
});

test("skips a disabled tab", async ({ page }) => {
  const list = page.getByRole("tablist", { name: "Project" });
  const overview = list.getByRole("tab", { name: "Overview" });

  await expect(async () => {
    await overview.focus();
    await page.keyboard.press("ArrowRight");
    await expect(list.getByRole("tab", { name: "Settings" })).toBeFocused({
      timeout: 1000,
    });
  }).toPass();
});

test("follows Up and Down when vertical", async ({ page }) => {
  const list = page.getByRole("tablist", { name: "Preferences" });

  await expect(list).toHaveAttribute("aria-orientation", "vertical");
  await expect(async () => {
    await list.getByRole("tab", { name: "General" }).focus();
    await page.keyboard.press("ArrowDown");
    await expect(list.getByRole("tab", { name: "Appearance" })).toBeFocused({
      timeout: 1000,
    });
  }).toPass();
});

test("swaps Left and Right in a right-to-left page", async ({ page }) => {
  const list = settings(page);
  await page.evaluate(() => (document.documentElement.dir = "rtl"));

  await expect(async () => {
    await list.getByRole("tab", { name: "Account" }).focus();
    await page.keyboard.press("ArrowLeft");
    await expect(list.getByRole("tab", { name: "Password" })).toBeFocused({
      timeout: 1000,
    });
  }).toPass();
});

test("continues on the next line when the tabs don't fit", async ({ page }) => {
  await page.setViewportSize({ width: 240, height: 800 });
  const list = await rect(settings(page));
  const first = await rect(settings(page).getByRole("tab").first());
  const last = await rect(settings(page).getByRole("tab").last());

  expect(last.top).toBeGreaterThan(first.top);
  near(last.left, list.left);
});

test("keeps the tabs on one line beside a field", async ({ page }) => {
  await withoutScripts(page);
  await settings(page).evaluate((list) => {
    const row = document.createElement("div");
    row.className = "flex";
    const field = document.createElement("input");
    field.className = "w-full min-w-0";
    list.before(row);
    row.append(list, field);
  });

  const first = await rect(settings(page).getByRole("tab").first());
  const last = await rect(settings(page).getByRole("tab").last());
  near(last.top, first.top);
});
