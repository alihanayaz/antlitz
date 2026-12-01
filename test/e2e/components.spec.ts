import { expect, near, rect, test } from "./fixtures";

test("a button command toggles an anchored popover", async ({ page }) => {
  await page.goto("/components/button");
  const trigger = page.locator('[commandfor="button-command"]');
  const popover = page.locator("#button-command");

  await trigger.click();
  await expect(popover).toBeVisible();

  const t = await rect(trigger);
  const p = await rect(popover);
  near(p.left, t.left);
  near(p.top, t.bottom + 4);

  await trigger.click();
  await expect(popover).toBeHidden();
});

test("an avatar keeps a loaded image and drops a broken one", async ({
  page,
}) => {
  await page.goto("/components/avatar");

  const loaded = page.getByRole("img", { name: "Ada Lovelace" }).first();
  const broken = page.getByRole("img", { name: "Grace Hopper" }).first();

  await expect(loaded.locator("img")).toHaveCount(1);
  await expect
    .poll(() =>
      loaded
        .locator("img")
        .evaluate((image: HTMLImageElement) => image.naturalWidth),
    )
    .toBeGreaterThan(0);
  await expect(broken.locator("img")).toHaveCount(0);
  await expect(broken).toHaveText("GH");
});

test("a disclosure opens natively and shares a name as an accordion", async ({
  page,
}) => {
  await page.goto("/components/disclosure");

  const accordion = page.locator("details[name]");
  const first = accordion.nth(0);
  const second = accordion.nth(1);

  await first.locator("summary").click();
  await expect(first).toHaveAttribute("open", "");
  await second.locator("summary").click();
  await expect(second).toHaveAttribute("open", "");
  await expect(first).not.toHaveAttribute("open", "");
});

for (const component of ["code", "kbd"]) {
  test(`${component} keeps one height across variants`, async ({ page }) => {
    await page.goto(`/components/${component}`);

    const heights = await page
      .locator(".not-typeset")
      .filter({ hasText: "export function Variants()" })
      .locator(":scope > div:first-child")
      .locator(component)
      .evaluateAll((elements) =>
        elements.map((element) => element.getBoundingClientRect().height),
      );

    expect(heights).toHaveLength(3);
    expect(new Set(heights).size).toBe(1);
  });
}
