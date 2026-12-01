import { test as base, expect, type Locator } from "@playwright/test";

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

export { expect };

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
