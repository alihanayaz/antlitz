import { expect, test, type Page } from "./fixtures";

test.beforeEach(async ({ page }) => {
  await page.goto("/components/combobox", { waitUntil: "networkidle" });
});

const combobox = (page: Page, name: string) =>
  page.getByRole("combobox", { name, exact: true });

test("finds an item without its accent and picks it with Enter", async ({
  page,
}) => {
  const country = combobox(page, "Delivery country");

  await country.fill("turk");
  await expect(page.getByRole("option")).toHaveText(["Türkiye"]);
  await country.press("Enter");

  await expect(country).toHaveValue("Türkiye");
  await expect(page.getByRole("listbox")).toBeHidden();
});

test("finds an item whether it is typed with ı or i", async ({ page }) => {
  await combobox(page, "City").fill("ıstanbul");
  await expect(page.getByRole("option")).toHaveText(["Istanbul"]);
});

test("finds the words of an item in any order", async ({ page }) => {
  await combobox(page, "Delivery country").fill("king united");
  await expect(page.getByRole("option")).toHaveText(["United Kingdom"]);
});

test("sends the value of the item, and nothing for a text without a match", async ({
  page,
}) => {
  const country = combobox(page, "Delivery country");
  const sent = page.getByRole("region", { name: "Notifications" });

  await country.fill("nowhere");
  await expect(page.locator("[popover]").getByText("No results")).toBeVisible();
  await country.press("Enter");
  await expect(country).toHaveValue("");
  await expect(sent.getByText("Delivery to")).toBeHidden();

  await country.fill("ger");
  await country.press("Enter");
  await country.press("Enter");
  await expect(sent.getByText("Delivery to de")).toBeVisible();
});

test("writes the reason when it is empty and starts over with the form", async ({
  page,
}) => {
  const country = combobox(page, "Delivery country");

  await page.getByRole("button", { name: "Send", exact: true }).click();
  await expect(country).toBeFocused();
  await expect(country).toHaveAccessibleDescription(/fill out this field/i);

  await country.press("ArrowDown");
  await page.getByRole("option", { name: "Japan" }).click();
  await expect(country).toHaveValue("Japan");
  await expect(country).toHaveAccessibleDescription("");

  await page.getByRole("button", { name: "Reset" }).click();
  await expect(country).toHaveValue("");
});

test("picks several items, and removes them with the keyboard or their button", async ({
  page,
}) => {
  const offices = combobox(page, "Offices");
  const chosen = page.getByRole("button", { name: /^Remove / });

  await offices.fill("rome");
  await offices.press("Enter");
  await expect(offices).toHaveValue("");
  await expect(page.getByRole("listbox")).toBeHidden();

  await offices.press("ArrowDown");
  await page.getByRole("option", { name: "Paris" }).click();
  await expect(page.getByRole("listbox")).toBeVisible();

  await offices.press("Escape");
  await expect(page.getByRole("listbox")).toBeHidden();
  await offices.press("Escape");
  await expect(chosen).toHaveCount(4);

  await offices.press("Backspace");
  await offices.press("ArrowLeft");
  await page.keyboard.press("ArrowLeft");
  await page.keyboard.press("Delete");
  await page.getByRole("button", { name: "Remove Berlin" }).click();
  await expect(chosen).toHaveCount(1);
  await expect(chosen).toHaveAccessibleName("Remove Rome");
  await expect(offices).toBeFocused();
});

test("opens above a dialog, and Escape closes only the list", async ({
  page,
}) => {
  await page.getByRole("button", { name: "Change city" }).click();
  const dialog = page.getByRole("dialog");
  const city = combobox(page, "New city");

  await city.click();
  await page.getByRole("option", { name: "Oslo" }).click();
  await expect(city).toHaveValue("Oslo");

  await city.press("ArrowDown");
  await expect(page.getByRole("listbox")).toBeVisible();
  await city.press("Escape");
  await expect(page.getByRole("listbox")).toBeHidden();
  await expect(dialog).toBeVisible();
  await expect(city).toHaveValue("Oslo");
});
