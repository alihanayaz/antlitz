import { expect, test } from "./fixtures";

const surfaces = ["--background", "--muted-subtle", "--muted"];
const text = ["--foreground", "--foreground-danger"];
const quiet = ["--foreground-muted", "--foreground-subtle"];
const fills = {
  "--primary-foreground": ["--primary", "--primary-hover"],
  "--danger-foreground": ["--danger", "--danger-hover"],
  "--danger-soft-foreground": ["--danger-soft", "--danger-soft-hover"],
  "--success-soft-foreground": ["--success-soft", "--success-soft-hover"],
  "--warning-soft-foreground": ["--warning-soft", "--warning-soft-hover"],
  "--info-soft-foreground": ["--info-soft", "--info-soft-hover"],
};
const tokens = [
  ...surfaces,
  ...text,
  ...quiet,
  ...Object.entries(fills).flat(2),
  "--border",
  "--input",
  "--ring",
];

const luminance = (rgb: number[]) =>
  rgb
    .map((channel) => channel / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
    .reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i], 0);

const ratio = (a: number[], b: number[]) => {
  const [lighter, darker] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (lighter + 0.05) / (darker + 0.05);
};

for (const theme of ["light", "dark"] as const) {
  test(`a solid card keeps its content readable (${theme})`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme: theme });
    await page.goto("/components/card");
    await page.addStyleTag({ content: "* { transition: none !important }" });

    const pairs = await page
      .locator("main .solid-surface", { hasText: "Popular" })
      .evaluate((card) => {
        const context = document
          .createElement("canvas")
          .getContext("2d", { willReadFrequently: true })!;
        const rgb = (color: string) => {
          context.fillStyle = color;
          context.fillRect(0, 0, 1, 1);
          return [...context.getImageData(0, 0, 1, 1).data.slice(0, 3)];
        };
        return [...card.querySelectorAll("*")]
          .filter((element) => element.children.length === 0)
          .map((element) => {
            let behind = element;
            while (
              getComputedStyle(behind).backgroundColor === "rgba(0, 0, 0, 0)"
            ) {
              behind = behind.parentElement!;
            }
            return {
              text: element.textContent,
              front: rgb(getComputedStyle(element).color),
              back: rgb(getComputedStyle(behind).backgroundColor),
            };
          });
      });

    expect(pairs).toHaveLength(5);
    for (const { text, front, back } of pairs) {
      expect(ratio(front, back), text).toBeGreaterThanOrEqual(4.5);
    }
  });
}

for (const contrast of ["no-preference", "more"] as const) {
  test(`tokens keep their contrast ratios (${contrast})`, async ({ page }) => {
    await page.emulateMedia({ contrast });
    await page.goto("/", { waitUntil: "networkidle" });

    const failures: string[] = [];

    for (const dark of [false, true]) {
      const colors = await page.evaluate(
        ({ dark, tokens }) => {
          document.documentElement.classList.toggle("dark", dark);
          const style = getComputedStyle(document.documentElement);
          const context = document
            .createElement("canvas")
            .getContext("2d", { willReadFrequently: true })!;
          return Object.fromEntries(
            tokens.map((token) => {
              context.clearRect(0, 0, 1, 1);
              context.fillStyle = style.getPropertyValue(token).trim();
              context.fillRect(0, 0, 1, 1);
              const [r, g, b] = context.getImageData(0, 0, 1, 1).data;
              return [token, [r, g, b]];
            }),
          );
        },
        { dark, tokens },
      );

      const check = (front: string, back: string, minimum: number) => {
        const value = ratio(colors[front], colors[back]);
        if (value < minimum) {
          failures.push(
            `${dark ? "dark" : "light"}: ${front} on ${back} is ${value.toFixed(2)}, needs ${minimum}`,
          );
        }
        return value;
      };

      for (const surface of surfaces) {
        for (const token of text) check(token, surface, 4.5);
        for (const token of quiet) {
          check(token, surface, contrast === "more" ? 7 : 4.5);
        }
        check("--ring", surface, 3);
      }
      for (const [foreground, backgrounds] of Object.entries(fills)) {
        for (const background of backgrounds) {
          check(foreground, background, 4.5);
        }
      }

      const input = check("--input", "--background", 3);
      if (contrast === "more") {
        const border = check("--border", "--background", 3);
        if (input <= border) {
          failures.push(
            `${dark ? "dark" : "light"}: --input is not stronger than --border`,
          );
        }
      }
    }

    expect(failures).toEqual([]);
  });
}
