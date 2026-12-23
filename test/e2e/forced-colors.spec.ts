import type { Page } from "@playwright/test";
import { expect, rect, test } from "./fixtures";

test.use({ forcedColors: "active" });

test.beforeEach(({ browserName }) => {
  test.skip(browserName === "webkit", "WebKit cannot emulate forced colors");
});

function background(page: Page, selector: string, pseudo?: string) {
  return page
    .locator(selector)
    .first()
    .evaluate(
      (element, pseudo) =>
        getComputedStyle(element, pseudo ?? null).backgroundColor,
      pseudo,
    );
}

function color(page: Page, selector: string) {
  return page
    .locator(selector)
    .first()
    .evaluate((element) => getComputedStyle(element).color);
}

async function pixel(page: Page, x: number, y: number) {
  const picture = await page.screenshot({
    clip: { x, y, width: 1, height: 1 },
  });

  return page.evaluate(
    async (source) => {
      const image = await createImageBitmap(await (await fetch(source)).blob());
      const context = document.createElement("canvas").getContext("2d")!;
      context.drawImage(image, 0, 0);
      const [red, green, blue] = context.getImageData(0, 0, 1, 1).data;
      return `rgb(${red}, ${green}, ${blue})`;
    },
    `data:image/png;base64,${picture.toString("base64")}`,
  );
}

async function pixelBehindText(page: Page, selector: string) {
  const element = page.locator(selector).first();
  await element.scrollIntoViewIfNeeded();
  const { x, y } = await element.evaluate((element) => {
    const range = document.createRange();
    range.selectNodeContents(element);
    const { x, y } = range.getBoundingClientRect();
    return { x, y };
  });
  return pixel(page, x + 2, y + 2);
}

for (const [name, route, chosen, other] of [
  ["a pressed button", "button", "[aria-pressed=true]", "[aria-pressed=false]"],
  [
    "the current link",
    "nav",
    "nav [aria-current]",
    "nav a:not([aria-current])",
  ],
  [
    "the current page",
    "pagination",
    "nav [aria-current]",
    "nav a:not([aria-current])",
  ],
  [
    "the chosen segment",
    "segmented-control",
    "label:has(:checked)",
    "label:has(:not(:checked))",
  ],
  [
    "the selected tab",
    "tabs",
    "[role=tab][aria-selected=true]",
    "[role=tab][aria-selected=false]",
  ],
]) {
  test(`${name} stands out and stays readable`, async ({ page }) => {
    await page.goto(`/components/${route}`);
    await page.addStyleTag({ content: "* { transition: none !important }" });
    const highlight = await background(page, `main ${chosen}`);
    const text = await color(page, `main ${chosen}`);

    expect(highlight).not.toBe(await background(page, `main ${other}`));
    expect(await pixelBehindText(page, `main ${chosen}`)).toBe(highlight);

    await page.locator(`main ${chosen}`).first().hover();
    expect(await background(page, `main ${chosen}`)).toBe(highlight);
    expect(await color(page, `main ${chosen}`)).toBe(text);
  });
}

test("a checkbox keeps its mark visible", async ({ page }) => {
  await page.goto("/components/checkbox");

  expect(await color(page, "main input + svg")).toBe(await color(page, "body"));
});

test("a progress bar keeps its fill and its track visible", async ({
  page,
}) => {
  await page.goto("/components/progress");
  const bar = "main [role=progressbar]";

  expect(await background(page, `${bar} > *`)).not.toBe(
    await background(page, bar),
  );
  expect(
    await page
      .locator(bar)
      .first()
      .evaluate((element) => getComputedStyle(element).outlineStyle),
  ).not.toBe("none");
});

test("a separator keeps its line visible", async ({ page }) => {
  await page.goto("/components/separator");

  expect(await background(page, "main hr")).toBe(await color(page, "body"));
});

test("a slider keeps its thumb and its track visible", async ({ page }) => {
  await page.goto("/components/slider");
  const canvas = await background(page, "body");

  for (const state of ["", "[aria-invalid]"]) {
    const slider = page.locator(`main input[type=range]${state}`).first();
    await slider.fill("0");
    await slider.scrollIntoViewIfNeeded();
    const { left, top, right, bottom } = await rect(slider);
    const middle = (top + bottom) / 2;
    const thumb = await pixel(page, left + 5, middle);
    const track = await pixel(page, right - 5, middle);

    expect([canvas, track]).not.toContain(thumb);
    expect(track).not.toBe(canvas);
  }
});

test("a switch keeps its thumb and its state visible", async ({ page }) => {
  await page.goto("/components/switch");

  for (const state of ["", "[aria-invalid]"]) {
    const track = `main input[role=switch]${state}:not(:checked)`;
    const checked = `main input[role=switch]${state}:checked`;

    expect(await background(page, `${track} + span`)).not.toBe(
      await background(page, track),
    );
    expect(await background(page, `${checked} + span`)).not.toBe(
      await background(page, checked),
    );
    expect(await background(page, checked)).not.toBe(
      await background(page, track),
    );
  }
});
