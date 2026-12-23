import AxeBuilder from "@axe-core/playwright";
import { readdirSync } from "node:fs";

import { expect, test } from "./fixtures";

const routes = readdirSync("docs/app", { recursive: true, encoding: "utf8" })
  .filter((file) => /(^|\/)page\.(mdx|tsx)$/.test(file))
  .map((file) => `/${file.replace(/(^|\/)page\.(mdx|tsx)$/, "")}`)
  .map((route) => route.replace("/(site)", "") || "/")
  .concat("/404")
  .sort();

for (const theme of ["light", "dark"]) {
  test.describe(`in ${theme} mode`, () => {
    for (const route of routes) {
      test(`${route} has no accessibility violations`, async ({ page }) => {
        await page.addInitScript((theme) => {
          localStorage.setItem("theme", theme);
        }, theme);
        await page.goto(route);
        await expect(page.locator("html")).toContainClass(theme);

        const { violations } = await new AxeBuilder({ page })
          .disableRules(["landmark-unique"])
          .analyze();

        expect(
          violations.flatMap((violation) =>
            violation.nodes.map(
              (node) => `${violation.id}: ${node.target.join(" ")}`,
            ),
          ),
        ).toEqual([]);

        const ids = await page
          .locator("[id]")
          .evaluateAll((elements) => elements.map(({ id }) => id));
        expect(ids, "every id is used once").toEqual([...new Set(ids)]);
      });
    }
  });
}
