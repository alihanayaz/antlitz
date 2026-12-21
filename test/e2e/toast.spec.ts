import { expect, test } from "./fixtures";

test.beforeEach(async ({ page }) => {
  await page.goto("/components/toast");
});

const region = (page: import("@playwright/test").Page) =>
  page.getByRole("region", { name: "Notifications" });

const showToast = async (
  page: import("@playwright/test").Page,
  button: string,
  text: string,
) => {
  await expect(async () => {
    await page.getByRole("button", { name: button, exact: true }).click();
    await expect(region(page).getByText(text)).toBeVisible({ timeout: 1000 });
  }).toPass();
};

test("shows a toast in a polite live region and closes it by hand", async ({
  page,
}) => {
  await showToast(page, "Save", "Changes saved");

  await expect(region(page).locator("ol")).toHaveAttribute(
    "aria-live",
    "polite",
  );
  await region(page)
    .getByRole("button", { name: "Dismiss notification" })
    .click();
  await expect(region(page).getByText("Changes saved")).toBeHidden();
});

test("closes on its own after its duration", async ({ page }) => {
  await showToast(page, "Save", "Changes saved");
  await page.mouse.move(5, 5);
  await expect(region(page).getByText("Changes saved")).toBeHidden({
    timeout: 8000,
  });
});

test("draws a border around a plain toast", async ({ page }) => {
  await showToast(page, "Save", "Changes saved");
  await expect(region(page).locator("li")).not.toHaveCSS(
    "border-top-color",
    "rgba(0, 0, 0, 0)",
  );
});

test("announces a danger toast as an alert", async ({ page }) => {
  await showToast(page, "danger", "A danger toast");
  await expect(region(page).getByRole("alert")).toHaveText(/A danger toast/);
});

test("runs an action that dismisses its toast", async ({ page }) => {
  await showToast(page, "Archive", "Message archived");
  await region(page).getByRole("button", { name: "Undo" }).click();
  await expect(region(page).getByText("Message archived")).toBeHidden();
});

test("keeps a persistent toast until it is dismissed", async ({ page }) => {
  await showToast(page, "Pause upload", "Upload paused");
  await page.mouse.move(5, 5);
  await page.waitForTimeout(6000);
  await expect(region(page).getByText("Upload paused")).toBeVisible();
});

test("moves focus along the stack and back as toasts are dismissed", async ({
  page,
}) => {
  await showToast(page, "Save", "Changes saved");
  await showToast(page, "Invite", "Invitation sent");
  await page.mouse.move(5, 5);
  const invite = page.getByRole("button", { name: "Invite", exact: true });
  const dismiss = region(page).getByRole("button", {
    name: "Dismiss notification",
  });

  await invite.focus();
  await dismiss.first().focus();
  await page.keyboard.press("Enter");
  await expect(dismiss).toHaveCount(1);
  await expect(dismiss).toBeFocused();

  await page.keyboard.press("Enter");
  await expect(dismiss).toHaveCount(0);
  await expect(invite).toBeFocused();
});

test("closes the rest on time once focus leaves", async ({ page }) => {
  await showToast(page, "Save", "Changes saved");
  await showToast(page, "Invite", "Invitation sent");
  await page.mouse.move(5, 5);
  const dismiss = region(page).getByRole("button", {
    name: "Dismiss notification",
  });

  await dismiss.first().focus();
  await page.keyboard.press("Enter");
  await expect(dismiss).toHaveCount(1);
  await page.getByRole("button", { name: "Save", exact: true }).focus();
  await expect(region(page).locator("li")).toHaveCount(0, { timeout: 8000 });
});

test("shows the dismiss button in full while it has keyboard focus", async ({
  page,
  browserName,
}) => {
  await showToast(page, "Save", "Changes saved");
  await page.locator("main :is(a[href], button, pre)").last().focus();
  await page.keyboard.press(browserName === "webkit" ? "Alt+Tab" : "Tab");
  const dismiss = region(page).getByRole("button", {
    name: "Dismiss notification",
  });

  await expect(dismiss).toBeFocused();
  await expect(dismiss).toHaveCSS("opacity", "1");
});
