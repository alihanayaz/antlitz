import { expect, test, type Page } from "./fixtures";

const day = (page: Page, calendar: number, date: string) =>
  page
    .getByRole("grid")
    .nth(calendar)
    .getByRole("button", { name: date, exact: true });

const picked = (page: Page, calendar: number) =>
  page
    .getByRole("grid")
    .nth(calendar)
    .getByRole("gridcell", { selected: true });

test.beforeEach(async ({ page }) => {
  await page.goto("/components/calendar");
});

test("the keys of a calendar move by day, week, month and year", async ({
  page,
}) => {
  await day(page, 0, "Thursday, January 14, 2027").click();

  for (const [key, date] of [
    ["ArrowRight", "Friday, January 15, 2027"],
    ["ArrowDown", "Friday, January 22, 2027"],
    ["Home", "Sunday, January 17, 2027"],
    ["End", "Saturday, January 23, 2027"],
    ["PageDown", "Tuesday, February 23, 2027"],
    ["Shift+PageUp", "Monday, February 23, 2026"],
  ] as const) {
    await page.keyboard.press(key);
    await expect(day(page, 0, date)).toBeFocused();
  }

  await page.keyboard.press("Enter");
  await expect(picked(page, 0)).toHaveText("23");
});

test("a calendar range takes its two ends in any order", async ({ page }) => {
  await expect(picked(page, 1)).toHaveCount(10);
  await day(page, 1, "Friday, January 8, 2027").click();
  await expect(picked(page, 1)).toHaveCount(1);
  await day(page, 1, "Tuesday, January 5, 2027").click();
  await expect(picked(page, 1)).toHaveText(["5", "6", "7", "8"]);
});

test("a calendar stops at its limits and skips disabled days", async ({
  page,
}) => {
  await day(page, 2, "Thursday, January 14, 2027").click();
  await page.keyboard.press("PageUp");
  await expect(day(page, 2, "Monday, January 11, 2027")).toBeFocused();
  await page.keyboard.press("End");
  await page.keyboard.press("Enter");
  await expect(picked(page, 2)).toHaveText("14");
});

test.describe("west of Greenwich", () => {
  test.use({ timezoneId: "America/Los_Angeles" });

  test("a date field asks for a date and takes a picked or a typed one", async ({
    page,
  }) => {
    await page.goto("/components/calendar");
    const field = page.getByLabel(/^Pickup date/).first();
    await page.getByRole("button", { name: "Reserve" }).click();
    await expect(field).toBeFocused();
    await expect(field).toHaveAccessibleDescription(/field/);

    await page.getByRole("button", { name: "Open the calendar" }).click();
    const calendar = page.locator("#calendar-pickup");
    await calendar
      .getByRole("button", { name: /^Wednesday/ })
      .last()
      .click();
    await expect(calendar).toBeHidden();
    await expect(field).toHaveValue(/^\d{4}-\d\d-\d\d$/);
    await expect(field).toHaveAccessibleDescription("Monday to Friday.");

    await field.fill("2027-01-09");
    await expect(field).toHaveAccessibleDescription(/closed/);
  });

  test("a date picker sends the day that was picked and closes", async ({
    page,
  }) => {
    const button = page.getByRole("button", { name: "Pick a date" });
    const popover = page.locator("#calendar-date");

    await button.click();
    await popover.getByRole("button", { name: "Next month" }).click();
    const target = popover.getByRole("button", { name: / 15, / });
    const label = await target.getAttribute("aria-label");
    await target.click();

    await expect(popover).toBeHidden();
    const sent = await page.locator("input[name=delivery]").inputValue();
    expect(
      new Date(sent).toLocaleDateString("en", {
        dateStyle: "full",
        timeZone: "UTC",
      }),
    ).toBe(label);
  });
});
