import { expect, near, rect, test } from "./fixtures";

const sidebar = "aside.md\\:block";
const menu = "aside details";

test.describe("on a phone", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("folds the navigation into a menu that closes after use", async ({
    page,
  }) => {
    await page.goto("/components/pagination");

    await expect(page.locator(sidebar)).toBeHidden();
    await expect(page.locator(menu)).not.toHaveAttribute("open", "");

    await page.locator(`${menu} summary`).click();
    await page.locator(menu).getByRole("link", { name: "Alert" }).click();

    await expect(page).toHaveURL(/\/components\/alert$/);
    await expect(page.locator(menu)).not.toHaveAttribute("open", "");
    await expect(page.locator(`${menu} a[aria-current="page"]`)).toHaveText(
      "Alert",
    );
  });

  test("never scrolls sideways", async ({ page }) => {
    test.setTimeout(60_000);
    await page.goto("/");
    const routes = await page
      .locator(`${menu} a`)
      .evaluateAll((links) =>
        links.map((link) => new URL((link as HTMLAnchorElement).href).pathname),
      );

    const demos = routes
      .filter((route) => route.startsWith("/examples/"))
      .map((route) => route.replace("/examples/", "/demo/"));

    const overflowing: string[] = [];
    for (const route of [...routes, ...demos]) {
      await page.goto(route);
      const [scrollWidth, width] = await page.evaluate(() => [
        document.documentElement.scrollWidth,
        innerWidth,
      ]);
      if (scrollWidth > width) overflowing.push(route);
    }

    expect(routes.length).toBeGreaterThan(30);
    expect(demos.length).toBeGreaterThan(2);
    expect(overflowing).toEqual([]);
  });
});

test("the sidebar marks the page, also after moving to another", async ({
  page,
}) => {
  await page.goto("/components/alert");
  const nav = page.getByRole("navigation", { name: "Components" });
  const current = nav.locator('[aria-current="page"]');
  await expect(current).toHaveText("Alert");

  await nav.getByRole("link", { name: "Avatar" }).click();
  await expect(page).toHaveURL("/components/avatar");
  await expect(current).toHaveText("Avatar");
});

test("the logo leads back to the top of the home page", async ({ page }) => {
  await page.goto("/components/pagination", { waitUntil: "networkidle" });
  await page.locator(sidebar).getByRole("link", { name: "antlitz" }).click();

  await expect(page).toHaveURL("/");
  await expect(page.locator("h1")).toBeInViewport();
});

test("the eyes follow the pointer but never reach the menu", async ({
  page,
}) => {
  await page.goto("/");
  const eyes = page.locator("header [aria-hidden] > div");
  const room = eyes.locator("..");
  const toggle = page.locator("header").getByRole("button", { name: "Dark" });

  await expect(async () => {
    await page.mouse.move(890, 400);
    await page.mouse.move(900, 400);
    await page.waitForTimeout(300);
    const { left, right } = await rect(eyes);
    near((left + right) / 2, 900);
  }).toPass();

  await page.mouse.move(0, 400);
  await expect(async () => {
    near((await rect(eyes)).left, (await rect(room)).left);
  }).toPass();
  expect((await rect(room)).left).toBeGreaterThan((await rect(toggle)).right);
});

test("the eyes stay still under reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/", { waitUntil: "networkidle" });
  const eyes = page.locator("header [aria-hidden] > div");
  const { left } = await rect(eyes);

  await page.mouse.move(0, 400);
  await page.waitForTimeout(300);
  near((await rect(eyes)).left, left);
});

test("every page in the sitemap has an address and a description of its own", async ({
  request,
}) => {
  const read = async (path: string) => (await request.get(path)).text();
  const addresses = Array.from(
    (await read("/sitemap.xml")).matchAll(/<loc>(.+?)\/?<\/loc>/g),
    ([, address]) => address,
  );
  const descriptions = new Set<string | undefined>();

  for (const address of addresses) {
    const html = await read(new URL(address).pathname);
    expect(html).toContain(`<link rel="canonical" href="${address}"/>`);
    descriptions.add(
      html.match(/<meta name="description" content="(.+?)"/)?.[1],
    );
  }
  expect(addresses.length).toBeGreaterThan(30);
  expect(descriptions.size).toBe(addresses.length);
});

test("the brand page offers every logo file", async ({ page, request }) => {
  await page.goto("/brand");
  const files = await page
    .locator('main a[href$=".svg"]')
    .evaluateAll((links) => links.map((link) => link.getAttribute("href")!));

  expect(files).toHaveLength(5);
  for (const file of files) {
    const { "content-type": type } = (await request.get(file)).headers();
    expect(type).toBe("image/svg+xml");
  }
});

test("every page has its own share image", async ({ page, request }) => {
  await page.goto("/");
  const routes = await page
    .locator(`${sidebar} li a`)
    .evaluateAll((links) =>
      links.map((link) => new URL((link as HTMLAnchorElement).href).pathname),
    );

  const images = new Set<string>();
  for (const route of routes) {
    const html = await (await request.get(route)).text();
    const [, url] = html.match(/property="og:image" content="(.+?)"/)!;
    const image = await request.get(new URL(url).pathname);
    expect(image.headers()["content-type"]).toBe("image/png");
    images.add((await image.body()).toString("base64"));
  }

  expect(routes.length).toBeGreaterThan(30);
  expect(images.size).toBe(routes.length);
});

test("every page has a Markdown version, listed in llms.txt", async ({
  page,
  request,
}) => {
  await page.goto("/components/button");
  await expect(
    page.getByRole("link", { name: "This page as Markdown" }),
  ).toHaveAttribute("href", "/components/button.md");

  const pages = await page.locator(`${sidebar} li a`).count();
  const list = await (await request.get("/llms.txt")).text();
  const files = Array.from(list.matchAll(/\]\((.+?\.md)\)/g), ([, url]) => url);
  expect(files).toHaveLength(pages);

  for (const file of files) {
    const response = await request.get(new URL(file).pathname);
    expect(response.headers()["content-type"]).toContain("text/markdown");
    expect(await response.text()).toMatch(/^# \w/);
  }

  const button = await (await request.get("/components/button.md")).text();
  expect(button).toContain("| `size` |");
  expect(button).toContain("export function Variants()");
});

test("the search opens a page by another name, or a section of one", async ({
  page,
}) => {
  await page.goto("/components/button", { waitUntil: "networkidle" });
  const search = page.getByRole("combobox", { name: "Search the docs" });

  await page.keyboard.press("ControlOrMeta+k");
  await search.fill("modal");
  await expect(page.getByRole("option")).toHaveText(["Modal → Dialog"]);
  await search.press("Enter");
  await expect(page).toHaveURL(/\/components\/dialog$/);
  await expect(search).toBeHidden();

  await page.getByRole("button", { name: "Search" }).click();
  await search.fill("field server");
  await expect(page.getByRole("option")).toHaveText(["Field › Server errors"]);
  await search.press("Enter");
  await expect(page).toHaveURL(/\/components\/field#server-errors$/);
  await expect(
    page.getByRole("heading", { name: "Server errors" }),
  ).toBeInViewport();
});

test("every search result leads to a page and a section that exist", async ({
  request,
}) => {
  const items = await (await request.get("/search.json")).json();
  const pages = new Map<string, string>();

  for (const { href, label } of items) {
    const [path, id] = href.split("#");
    if (!pages.has(path)) {
      pages.set(path, await (await request.get(path)).text());
    }
    expect(pages.get(path), label).toContain(id ? `id="${id}"` : "<h1");
  }
  expect(pages.size).toBeGreaterThan(40);
});

test("prints a dark page in light colours", async ({ page }) => {
  await page.goto("/styles/typeset");

  const tokens = (dark: boolean) =>
    page.evaluate((dark) => {
      document.documentElement.classList.toggle("dark", dark);
      const root = getComputedStyle(document.documentElement);
      return ["--background", "--foreground"].map((token) =>
        root.getPropertyValue(token).trim(),
      );
    }, dark);

  const light = await tokens(false);
  const dark = await tokens(true);
  await page.emulateMedia({ media: "print" });

  expect(dark).not.toEqual(light);
  expect(await tokens(true)).toEqual(light);
});

test("printed prose keeps headings with their text and wraps code", async ({
  page,
}) => {
  await page.goto("/styles/typeset");
  await page.emulateMedia({ media: "print" });

  expect(
    await page.evaluate(() => ({
      heading: getComputedStyle(document.querySelector("main h2")!).breakAfter,
      code: getComputedStyle(document.querySelector("main pre")!).whiteSpace,
    })),
  ).toEqual({ heading: "avoid", code: "pre-wrap" });
});

test("a code sample's copy button copies exactly its code", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: async (text: string) => {
          document.documentElement.dataset.copied = text;
        },
      },
    });
  });
  await page.goto("/components/button");
  const copied = () =>
    page.evaluate(() => document.documentElement.dataset.copied);

  const fence = page.locator("main div:has(> pre)").first();
  await fence.getByRole("button", { name: "Copy" }).click();
  await expect.poll(copied).toBe('import { Button } from "antlitz";');
  await expect(fence.getByRole("button", { name: "Copied" })).toBeVisible();
  await expect(fence.getByRole("status")).toHaveText("Copied");

  const sample = page.locator("main .not-typeset div:has(> pre)").first();
  await sample.getByRole("button", { name: "Copy" }).click();
  await expect.poll(copied).toBe(await sample.locator("pre").textContent());
  expect(await copied()).toMatch(/^export function \w+\(\) \{[\s\S]*\n\}$/);
});
