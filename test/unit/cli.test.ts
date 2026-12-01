import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { beforeAll, describe, expect, it, vi } from "vitest";

vi.mock("node:child_process", () => ({
  spawnSync: vi.fn(() => ({ status: 0 })),
}));

const { init } = await import("../../src/cli/init");

beforeAll(() => {
  vi.spyOn(process.stdout, "write").mockImplementation(() => true);
});

async function patch(stylesheet: string | null) {
  const cwd = mkdtempSync(path.join(tmpdir(), "antlitz-init-"));
  writeFileSync(
    path.join(cwd, "package.json"),
    JSON.stringify({
      dependencies: { next: "16.0.0", tailwindcss: "^4.1.0" },
    }),
  );
  writeFileSync(path.join(cwd, "package-lock.json"), "{}");
  mkdirSync(path.join(cwd, "app"));
  if (stylesheet !== null) {
    writeFileSync(path.join(cwd, "app/globals.css"), stylesheet);
  }

  await init({ yes: true, cwd });
  return readFileSync(path.join(cwd, "app/globals.css"), "utf8");
}

const THEME = '@import "antlitz/theme.css";';

describe("antlitz init", () => {
  it("adds the theme after a double-quoted tailwind import", async () => {
    expect(await patch('@import "tailwindcss";\n\nbody {}\n')).toBe(
      `@import "tailwindcss";\n${THEME}\n\nbody {}\n`,
    );
  });

  it("recognises a single-quoted import with options", async () => {
    expect(await patch("@import 'tailwindcss' source(none);\n")).toBe(
      `@import 'tailwindcss' source(none);\n${THEME}\n`,
    );
  });

  it("adds the theme after the last of the split tailwind imports", async () => {
    const split = [
      '@import "tailwindcss/theme.css" layer(theme);',
      '@import "tailwindcss/utilities.css" layer(utilities);',
      "",
    ].join("\n");

    expect(await patch(split)).toBe(
      [
        '@import "tailwindcss/theme.css" layer(theme);',
        '@import "tailwindcss/utilities.css" layer(utilities);',
        THEME,
        "",
      ].join("\n"),
    );
  });

  it("leaves a stylesheet that already imports the theme alone", async () => {
    const configured = "@import 'tailwindcss';\n@import 'antlitz/theme.css';\n";
    expect(await patch(configured)).toBe(configured);
  });

  it("ignores a commented-out theme import", async () => {
    expect(
      await patch(
        '/* @import "antlitz/theme.css"; */\n@import "tailwindcss";\n',
      ),
    ).toBe(
      `/* @import "antlitz/theme.css"; */\n@import "tailwindcss";\n${THEME}\n`,
    );
  });

  it("prepends both imports when tailwind is missing", async () => {
    expect(await patch("body {}\n")).toBe(
      `@import "tailwindcss";\n${THEME}\nbody {}\n`,
    );
  });

  it("creates the stylesheet when there is none", async () => {
    expect(await patch(null)).toBe(`@import "tailwindcss";\n${THEME}\n`);
  });

  it("keeps Windows line endings", async () => {
    expect(await patch('@import "tailwindcss";\r\nbody {}\r\n')).toBe(
      `@import "tailwindcss";\r\n${THEME}\r\nbody {}\r\n`,
    );
  });
});
