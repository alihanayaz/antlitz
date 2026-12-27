import {
  emulateOlderBrowser,
  expect,
  test,
  withoutScripts,
  type Locator,
  type Page,
} from "./fixtures";

test.beforeEach(async ({ page }) => {
  await page.goto("/components/dialog");
});

const opener = (page: Page, id = "dialog-basic") =>
  page.locator(`[commandfor="${id}"][command="show-modal"]`);

const isModal = (dialog: Locator) =>
  dialog.evaluate((element) => element.matches(":modal"));

const returnValue = (dialog: Locator) =>
  dialog.evaluate((element: HTMLDialogElement) => element.returnValue);

const pageOverflow = (page: Page) =>
  page.evaluate(() => getComputedStyle(document.documentElement).overflow);

test("opens as a named, described modal and moves focus in", async ({
  page,
}) => {
  const dialog = page.locator("#dialog-basic");

  await opener(page).click();

  await expect(dialog).toBeVisible();
  expect(await isModal(dialog)).toBe(true);
  await expect(dialog).toHaveRole("dialog");
  await expect(dialog).toHaveAccessibleName("Delete this project?");
  await expect(dialog).toHaveAccessibleDescription(/cannot be undone/);
  expect(
    await dialog.evaluate((element) =>
      element.contains(document.activeElement),
    ),
  ).toBe(true);
});

test("draws the overlay token behind it and holds the page still", async ({
  page,
}) => {
  await opener(page).click();

  const backdrop = await page
    .locator("#dialog-basic")
    .evaluate((element) => getComputedStyle(element, "::backdrop").background);
  expect(backdrop).toMatch(/0\.4\)/);
  expect(await pageOverflow(page)).toBe("hidden");

  await page.keyboard.press("Escape");
  expect(await pageOverflow(page)).not.toBe("hidden");
});

test("closes on Escape and returns focus to its trigger", async ({ page }) => {
  const trigger = opener(page);

  await trigger.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("#dialog-basic")).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(page.locator("#dialog-basic")).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("closes with the close command's value", async ({ page }) => {
  const dialog = page.locator("#dialog-basic");

  await opener(page).click();
  await dialog.locator('[value="delete"]').click();

  await expect(dialog).toBeHidden();
  expect(await returnValue(dialog)).toBe("delete");
});

test("follows state, and keeps it up to date when it closes by itself", async ({
  page,
}) => {
  const dialog = page.getByRole("dialog", { name: "Archive this project?" });
  const trigger = page.getByRole("button", {
    name: "Project",
    exact: true,
  });
  const open = async () => {
    await trigger.press("Enter");
    await page.getByRole("menuitem", { name: "Archive" }).press("Enter");
  };

  await open();
  await expect(dialog).toBeVisible();
  expect(await isModal(dialog)).toBe(true);

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();

  await open();
  await expect(dialog).toBeVisible();
  await dialog.getByRole("button", { name: "Archive" }).click();
  await expect(dialog).toBeHidden();
});

test("submits a method=dialog form only once it is valid", async ({ page }) => {
  const dialog = page.locator("#dialog-form");
  const name = dialog.locator('input[name="name"]');
  const save = page.locator('[form="dialog-form-fields"]');

  await opener(page, "dialog-form").click();
  await name.fill("");
  await save.click();
  await expect(dialog).toBeVisible();

  await name.fill("Renamed");
  await save.click();
  await expect(dialog).toBeHidden();
  expect(await returnValue(dialog)).toBe("save");
});

test("closes on a backdrop click only when closedby is any", async ({
  page,
}) => {
  const dismissible = page.locator("#dialog-dismiss");
  const strict = page.locator("#dialog-basic");

  await opener(page, "dialog-dismiss").click();
  await expect(dismissible).toBeVisible();
  await page.mouse.click(5, 5);
  await expect(dismissible).toBeHidden();

  await opener(page).click();
  await page.mouse.click(5, 5);
  await expect(strict).toBeVisible();
});

test("stays hidden while closed, also with a layout class", async ({
  page,
}) => {
  await withoutScripts(page);
  const dialog = page.locator("#dialog-basic");

  await dialog.evaluate((element) => element.classList.add("grid"));

  await expect(dialog).toBeHidden();
});

test("keeps a 16px margin on a phone", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await opener(page, "dialog-form").click();

  const box = await page.locator("#dialog-form").boundingBox();
  expect(Math.round(box!.x)).toBe(16);
  expect(Math.round(390 - box!.x - box!.width)).toBe(16);
});

test("opens at its top when it is taller than the screen", async ({ page }) => {
  await opener(page).scrollIntoViewIfNeeded();
  await page.setViewportSize({ width: 390, height: 180 });
  await opener(page).click();

  const dialog = page.locator("#dialog-basic");
  await expect(dialog).toHaveCSS("opacity", "1");
  const [top, hidden] = await dialog.evaluate((element) => [
    element.scrollTop,
    element.scrollHeight - element.clientHeight,
  ]);
  expect(hidden).toBeGreaterThan(20);
  expect(top).toBe(0);
});

for (const [reducedMotion, title] of [
  ["no-preference", "fades in when it opens"],
  ["reduce", "opens without fading when motion is reduced"],
] as const) {
  test(title, async ({ page }) => {
    await page.emulateMedia({ reducedMotion });
    await withoutScripts(page);

    const dialog = page.locator("#dialog-basic");

    const start = await dialog.evaluate((element: HTMLDialogElement) => {
      element.showModal();
      return getComputedStyle(element).opacity;
    });

    expect(start).toBe(reducedMotion === "reduce" ? "1" : "0");
    await expect(dialog).toHaveCSS("opacity", "1");
  });
}

test("a side dialog fills its edge and slides in from it", async ({ page }) => {
  await page.setViewportSize({ width: 1000, height: 700 });
  await withoutScripts(page);

  const open = (side: string, dir: "ltr" | "rtl") =>
    page
      .locator(`#dialog-side-${side}`)
      .evaluate(async (dialog: HTMLDialogElement, dir) => {
        const settle = () =>
          Promise.all(dialog.getAnimations().map(({ finished }) => finished));

        document.documentElement.dir = dir;
        dialog.showModal();
        const from = getComputedStyle(dialog).translate;
        await settle();
        const box = dialog.getBoundingClientRect();
        dialog.close();
        await settle();
        return {
          box: [box.left, box.top, box.width, box.height].map(Math.round),
          from,
        };
      }, dir);

  expect(await open("end", "ltr")).toMatchObject({
    box: [552, 0, 448, 700],
    from: expect.stringMatching(/^\d/),
  });
  expect(await open("end", "rtl")).toMatchObject({
    box: [0, 0, 448, 700],
    from: expect.stringMatching(/^-/),
  });
  expect(await open("bottom", "ltr")).toMatchObject({
    box: [0, 542, 1000, 158],
    from: expect.stringMatching(/^0px \d/),
  });
});

test.describe("without invoker commands and closedby", () => {
  test.beforeEach(({ page }) => emulateOlderBrowser(page));

  test("opens and closes from its buttons", async ({ page }) => {
    const dialog = page.locator("#dialog-basic");

    await expect(async () => {
      await opener(page).click();
      await expect(dialog).toBeVisible({ timeout: 1000 });
    }).toPass();
    expect(await isModal(dialog)).toBe(true);

    await dialog.locator('[value="delete"]').click();
    await expect(dialog).toBeHidden();
    expect(await returnValue(dialog)).toBe("delete");
  });

  test("closes on a click that starts and ends on the backdrop", async ({
    page,
  }) => {
    const dismissible = page.locator("#dialog-dismiss");
    const strict = page.locator("#dialog-basic");
    const { x, y } = await page.evaluate(() => ({
      x: innerWidth / 2,
      y: innerHeight / 2,
    }));

    await expect(async () => {
      await opener(page, "dialog-dismiss").click();
      await expect(dismissible).toBeVisible({ timeout: 1000 });
    }).toPass();
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(5, 5);
    await page.mouse.up();
    await expect(dismissible).toBeVisible();
    await page.mouse.click(5, 5);
    await expect(dismissible).toBeHidden();

    await opener(page).click();
    await page.mouse.click(5, 5);
    await expect(strict).toBeVisible();
  });
});
