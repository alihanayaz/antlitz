import { spawnSync } from "node:child_process";
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { stripVTControlCharacters } from "node:util";
import { beforeAll, describe, expect, it, vi } from "vitest";

vi.mock("node:child_process", () => ({
  spawnSync: vi.fn(() => ({ status: 0 })),
}));

const { init } = await import("../../src/cli/init");

const output: string[] = [];

beforeAll(() => {
  vi.spyOn(process.stdout, "write").mockImplementation((chunk) => {
    output.push(String(chunk));
    return true;
  });
});

async function run(
  dependencies: Record<string, string>,
  files: Record<string, string> = {},
) {
  const cwd = mkdtempSync(path.join(tmpdir(), "antlitz-init-"));
  writeFileSync(
    path.join(cwd, "package.json"),
    JSON.stringify({ dependencies }),
  );
  writeFileSync(path.join(cwd, "pnpm-lock.yaml"), "");
  for (const [file, contents] of Object.entries(files)) {
    mkdirSync(path.dirname(path.join(cwd, file)), { recursive: true });
    writeFileSync(path.join(cwd, file), contents);
  }

  vi.mocked(spawnSync).mockClear();
  output.length = 0;
  await init({ yes: true, cwd });

  return {
    installed: vi.mocked(spawnSync).mock.calls[0]?.[1],
    read: (file: string) => readFileSync(path.join(cwd, file), "utf8"),
    exists: (file: string) => existsSync(path.join(cwd, file)),
    output: stripVTControlCharacters(output.join(""))
      .replace(/[│◇◆●▲■└┌├─╮╯╰╭]/g, " ")
      .replace(/\s+/g, " "),
  };
}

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
  it("stops when there is no package.json", async () => {
    const cwd = mkdtempSync(path.join(tmpdir(), "antlitz-init-"));

    await expect(init({ yes: true, cwd })).rejects.toThrow(
      "No package.json found",
    );
  });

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

describe("antlitz init in a Vite project", () => {
  it("installs the Vite plugin and patches src/index.css", async () => {
    const result = await run(
      { vite: "^7.0.0" },
      { "src/index.css": ":root {}\n" },
    );

    expect(result.installed).toEqual([
      "add",
      "antlitz",
      "tailwindcss@^4",
      "@tailwindcss/vite@^4",
    ]);
    expect(result.read("src/index.css")).toBe(
      `@import "tailwindcss";\n${THEME}\n:root {}\n`,
    );
    expect(result.output).toContain(
      "Add the Tailwind CSS plugin to your Vite config",
    );
    expect(result.output).toContain(
      'import tailwindcss from "@tailwindcss/vite";',
    );
    expect(result.exists("app/globals.css")).toBe(false);
  });

  it("finds the stylesheet a Vue template uses", async () => {
    const result = await run(
      { vite: "^7.0.0", tailwindcss: "^4.1.0" },
      { "src/style.css": '@import "tailwindcss";\n' },
    );

    expect(result.installed).toEqual(["add", "antlitz"]);
    expect(result.read("src/style.css")).toBe(
      `@import "tailwindcss";\n${THEME}\n`,
    );
  });

  it("creates src/index.css and says it needs importing", async () => {
    const result = await run({ vite: "^7.0.0", tailwindcss: "^4.1.0" });

    expect(result.read("src/index.css")).toBe(
      `@import "tailwindcss";\n${THEME}\n`,
    );
    expect(result.output).toContain(
      "import it from your root layout or entry file",
    );
  });

  it("skips the plugin note when the config already uses it", async () => {
    const result = await run(
      { vite: "^7.0.0" },
      {
        "src/index.css": "",
        "vite.config.ts": 'import tailwindcss from "@tailwindcss/vite";\n',
      },
    );

    expect(result.output).not.toContain("Add the Tailwind CSS plugin");
  });
});

describe("antlitz init in a Next.js project without Tailwind", () => {
  it("installs the PostCSS plugin and writes its config", async () => {
    const result = await run({ next: "16.0.0" }, { "app/globals.css": "" });

    expect(result.installed).toEqual([
      "add",
      "antlitz",
      "tailwindcss@^4",
      "@tailwindcss/postcss@^4",
    ]);
    expect(result.read("postcss.config.mjs")).toContain(
      '"@tailwindcss/postcss"',
    );
    expect(result.output).not.toContain("@tailwindcss/vite");
  });
});

describe("antlitz init greeting", () => {
  it("names what it found in the project", async () => {
    expect(
      (await run({ next: "16.0.0", tailwindcss: "^4.1.0" })).output,
    ).toContain("Next.js, Tailwind CSS v4, pnpm");
    expect((await run({ vite: "^7.0.0" })).output).toContain("Vite, pnpm");
  });

  it("draws the letter only in a terminal", async () => {
    const log = await run({});
    process.stdout.isTTY = true;
    const terminal = await run({});
    process.stdout.isTTY = false;

    expect(log.output).not.toContain("▄");
    expect(terminal.output).toContain("▄");
    expect(terminal.output).toContain("antlitz pnpm");
  });
});
