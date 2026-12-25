import {
  test as base,
  expect,
  type Locator,
  type Page,
} from "@playwright/test";

const EXPECTED_MISSING = ["/does-not-exist.png", "/does-not-exist.jpg"];
const ABORTED_PREFETCH = /[?&]_rsc=\S* due to access control checks\.?$/;

export const test = base.extend<{ pageErrors: string[] }>({
  pageErrors: [
    async ({ page }, use) => {
      const errors: string[] = [];

      page.on("console", (message) => {
        if (message.type() !== "error") return;
        if (ABORTED_PREFETCH.test(message.text())) return;
        const source = message.location().url;
        if (EXPECTED_MISSING.some((missing) => source.endsWith(missing))) {
          return;
        }
        errors.push(message.text());
      });
      page.on("pageerror", (error) => {
        if (!ABORTED_PREFETCH.test(error.message)) errors.push(error.message);
      });

      await use(errors);
      expect(errors).toEqual([]);
    },
    { auto: true },
  ],
});

export { expect, type Locator, type Page };

export async function rect(locator: Locator) {
  const box = await locator.boundingBox();
  if (!box) throw new Error("Element is not visible");

  return {
    left: box.x,
    top: box.y,
    right: box.x + box.width,
    bottom: box.y + box.height,
  };
}

export function near(actual: number, expected: number) {
  expect(Math.abs(actual - expected)).toBeLessThanOrEqual(1);
}

export async function pixel(page: Page, x: number, y: number) {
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

export async function emulateOlderBrowser(page: Page) {
  await page.addInitScript(() => {
    Reflect.deleteProperty(HTMLButtonElement.prototype, "commandForElement");
    Reflect.deleteProperty(HTMLDialogElement.prototype, "closedBy");
    const cancelNative = (event: Event) => {
      if (event.isTrusted) event.preventDefault();
    };
    addEventListener("command", cancelNative, true);
    addEventListener("cancel", cancelNative, true);
  });
  await page.reload();
}

export async function withoutScripts(page: Page) {
  await page.route("**/*.js", (route) =>
    route.fulfill({ contentType: "text/javascript", body: "" }),
  );
  await page.reload();
}
