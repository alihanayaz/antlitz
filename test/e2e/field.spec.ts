import { expect, test, type Locator, type Page } from "./fixtures";

test.beforeEach(async ({ page }) => {
  await page.goto("/components/field");
});

const emailField = (page: Page) =>
  page.getByRole("textbox", { name: "Work email" });

const termsField = (page: Page) =>
  page.getByRole("checkbox", { name: "Accept the terms" });

const reason = (locator: Locator) =>
  locator.evaluate((input: HTMLInputElement) => input.validationMessage);

test("takes the danger look once an invalid value is edited", async ({
  page,
}) => {
  const email = emailField(page);
  const terms = termsField(page);
  const flagged = page.locator('input[aria-invalid="true"]').first();

  const border = (locator: Locator) =>
    locator.evaluate((element) => getComputedStyle(element).borderColor);
  const danger = await border(flagged);

  expect(await border(email)).not.toBe(danger);
  expect(await border(terms)).not.toBe(danger);

  await email.fill("not an email");
  await email.blur();
  await terms.check();
  await terms.uncheck();

  await expect.poll(() => border(email)).toBe(danger);
  await expect.poll(() => border(terms)).toBe(danger);
});

test("writes the browser's reason until the value is right", async ({
  page,
}) => {
  const email = emailField(page);

  await expect(async () => {
    await email.fill("ada");
    await email.blur();
    await expect(email).toHaveAccessibleDescription(await reason(email), {
      timeout: 1000,
    });
  }).toPass();
  expect(await reason(email)).not.toBe("");

  await email.fill("ada@example.com");
  await expect(email).toHaveAccessibleDescription("");
});

test("doesn't move the page under a click", async ({ page }) => {
  const email = emailField(page);
  const terms = termsField(page);

  await expect(async () => {
    await email.fill("ada");
    await email.blur();
    await expect(email).toHaveAccessibleDescription(await reason(email), {
      timeout: 1000,
    });
  }).toPass();
  await email.evaluate((input: HTMLInputElement) => input.form?.reset());
  await expect(email).toHaveAccessibleDescription("");

  await email.fill("ada");
  await terms.click({ delay: 100 });

  await expect(terms).toBeChecked();
  await expect(email).toHaveAccessibleDescription(await reason(email));
});

test("writes every reason once after a failed submit and goes to the first field", async ({
  page,
}) => {
  const email = emailField(page);
  const plan = page.getByRole("group", { name: "Plan" });
  const team = plan.getByRole("radio", { name: "Team" });

  await email.evaluate((input) =>
    input.addEventListener("invalid", (event) => {
      input.dataset.bubble = String(!event.defaultPrevented);
    }),
  );
  await expect(async () => {
    await page.getByRole("button", { name: "Create account" }).click();
    await expect(email).toHaveAttribute("data-bubble", "false", {
      timeout: 1000,
    });
  }).toPass();

  await expect(email).toBeFocused();
  await expect(email).toHaveAccessibleDescription(await reason(email));
  await expect(plan).toHaveAccessibleDescription(await reason(team));
  await expect(team).toHaveAccessibleDescription("");
});

test("shows the tab or the disclosure that hides the first invalid field", async ({
  page,
}) => {
  const street = page.getByLabel("Street");
  const submit = page.getByRole("button", { name: "Place order" });
  await page.waitForLoadState("networkidle");

  await submit.click();
  await expect(street).toBeFocused();
  await expect(page.getByRole("tab", { name: "Address" })).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await expect(street).toHaveAccessibleDescription(await reason(street));

  await page.getByRole("tab", { name: "Contact" }).click();
  await street.evaluate((input) => {
    const details = document.createElement("details");
    const field = input.parentElement!;
    field.replaceWith(details);
    details.append(field);
  });
  await submit.click();
  await expect(street).toBeFocused();
});

test("leaves the focus alone when a script checks the form", async ({
  page,
}) => {
  const email = emailField(page);
  const terms = termsField(page);

  await expect(async () => {
    await email.fill("ada");
    await terms.focus();
    await expect(email).toHaveAccessibleDescription(await reason(email), {
      timeout: 1000,
    });
  }).toPass();
  await email.evaluate((input: HTMLInputElement) =>
    input.form?.checkValidity(),
  );

  await expect(terms).toBeFocused();
});

test("keeps the values when the server answers with an error", async ({
  page,
}) => {
  const name = page.getByRole("textbox", { name: "Team name" });
  const country = page.getByRole("combobox", { name: "Country" });
  const size = page.getByRole("combobox", { name: "Team size" });
  await page.waitForLoadState("networkidle");

  await name.fill("Acme");
  await country.fill("ger");
  await country.press("Enter");
  await size.selectOption("11 to 50");
  await page.getByRole("button", { name: "Create team" }).click();

  await expect(name).toHaveAccessibleDescription(
    "The name Acme is already taken.",
  );
  await expect(name).toHaveValue("Acme");
  await expect(country).toHaveValue("Germany");
  await expect(size).toHaveValue("11 to 50");
});
