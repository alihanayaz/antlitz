import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  existsSync,
  globSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import path from "node:path";
import * as p from "@clack/prompts";
import { greet } from "./greet.js";

export type InitOptions = {
  cwd: string;
  yes?: boolean;
};

type PackageManager = "pnpm" | "yarn" | "bun" | "npm";

type ConsumerPackageJson = {
  dependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
};

const LOCKFILES: [file: string, manager: PackageManager][] = [
  ["pnpm-lock.yaml", "pnpm"],
  ["bun.lock", "bun"],
  ["bun.lockb", "bun"],
  ["yarn.lock", "yarn"],
  ["package-lock.json", "npm"],
];

const NEXT_CSS_CANDIDATES = [
  "app/globals.css",
  "src/app/globals.css",
  "styles/globals.css",
  "src/styles/globals.css",
];

const VITE_CSS_CANDIDATES = [
  "src/index.css",
  "src/style.css",
  "src/styles.css",
  "src/app.css",
];

const VITE_CONFIG_CANDIDATES = [
  "vite.config.ts",
  "vite.config.mts",
  "vite.config.js",
  "vite.config.mjs",
  "vite.config.cts",
  "vite.config.cjs",
];

const POSTCSS_CONFIG_CANDIDATES = [
  "postcss.config.mjs",
  "postcss.config.js",
  "postcss.config.ts",
  "postcss.config.cjs",
];

const TAILWIND_IMPORT = '@import "tailwindcss";';
const THEME_IMPORT = '@import "antlitz/theme.css";';

const TAILWIND_IMPORT_PATTERN =
  /^\s*@import\s+["']tailwindcss(?:\/[^"']*)?["']/;
const THEME_IMPORT_PATTERN = /^\s*@import\s+["']antlitz\/theme\.css["']/m;

const STARTER_STYLES: Record<string, string> = {
  b0f507f901fe: "create-next-app",
  "8b368ff35b03": "create-next-app",
  c03b0f077234: "create-next-app",
  "209fd49ffc58": "create-vite",
  "1f3f55f962ef": "create-vite",
  "516554f8bccc": "create-vite",
  "65cb9ae005fe": "create-react-router",
};

const GEIST_FONTS = `@theme inline {
  --font-sans: var(--font-geist-sans, sans-serif);
  --font-mono: var(--font-geist-mono, monospace);
}`;

const CLASHING_TOKEN_PATTERN = /^\s*(--(?:background|foreground|border))\s*:/gm;
const ELEMENT_RULE_PATTERN =
  /^((?:\*|[a-z][a-z0-9]*)(?:\s*,\s*(?:\*|[a-z][a-z0-9]*))*)\s*\{/gm;

const POSTCSS_CONFIG_CONTENTS = `const config = {
  plugins: ["@tailwindcss/postcss"],
};

export default config;
`;

const VITE_PLUGIN_NOTE = `import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [tailwindcss()],
});`;

function cancel(message: string): never {
  p.cancel(message);
  process.exit(1);
}

function findTailwindStylesheet(cwd: string) {
  return globSync("**/*.css", {
    cwd,
    exclude: (file) => /^(\.|node_modules$)/.test(path.basename(file)),
  }).find((file) =>
    readFileSync(path.join(cwd, file), "utf8")
      .split("\n")
      .some((line) => TAILWIND_IMPORT_PATTERN.test(line)),
  );
}

function findStarter(cssPath: string) {
  if (!existsSync(cssPath)) return undefined;

  const contents = readFileSync(cssPath, "utf8")
    .replace(/\s/g, "")
    .replaceAll("'", '"');
  const hash = createHash("sha256").update(contents).digest("hex");
  return STARTER_STYLES[hash.slice(0, 12)];
}

function findClashes(cssPath: string) {
  const contents = readFileSync(cssPath, "utf8");
  const names = [CLASHING_TOKEN_PATTERN, ELEMENT_RULE_PATTERN].flatMap(
    (pattern) => Array.from(contents.matchAll(pattern), ([, name]) => name),
  );
  return [...new Set(names.flatMap((name) => name.split(/\s*,\s*/)))];
}

function replaceStarterStyles(cssPath: string, isNext: boolean): "replaced" {
  const contents = readFileSync(cssPath, "utf8");
  const fonts = isNext ? GEIST_FONTS : contents.match(/@theme[^}]*\}/)?.[0];
  const imports = `${TAILWIND_IMPORT}\n${THEME_IMPORT}\n`;

  writeFileSync(cssPath, fonts ? `${imports}\n${fonts}\n` : imports);
  return "replaced";
}

function patchGlobalCss(
  cssPath: string,
): "created" | "patched" | "already-configured" {
  if (!existsSync(cssPath)) {
    mkdirSync(path.dirname(cssPath), { recursive: true });
    writeFileSync(cssPath, `${TAILWIND_IMPORT}\n${THEME_IMPORT}\n`);
    return "created";
  }

  const contents = readFileSync(cssPath, "utf8");
  if (THEME_IMPORT_PATTERN.test(contents)) return "already-configured";

  const eol = contents.includes("\r\n") ? "\r\n" : "\n";
  const lines = contents.split(eol);
  const lastTailwindLine = lines.reduce(
    (last, line, index) => (TAILWIND_IMPORT_PATTERN.test(line) ? index : last),
    -1,
  );

  if (lastTailwindLine === -1) {
    writeFileSync(
      cssPath,
      `${TAILWIND_IMPORT}${eol}${THEME_IMPORT}${eol}${contents}`,
    );
  } else {
    lines.splice(lastTailwindLine + 1, 0, THEME_IMPORT);
    writeFileSync(cssPath, lines.join(eol));
  }

  return "patched";
}

export async function init(options: InitOptions): Promise<void> {
  const cwd = path.resolve(options.cwd);

  const pkgPath = path.join(cwd, "package.json");
  if (!existsSync(pkgPath)) {
    throw new Error(
      `No package.json found in ${cwd} — run this inside a Node.js project.`,
    );
  }

  const pkg = JSON.parse(readFileSync(pkgPath, "utf8")) as ConsumerPackageJson;
  const dependency = (name: string) =>
    pkg.dependencies?.[name] ?? pkg.devDependencies?.[name];

  const isNext = dependency("next") !== undefined;
  const isAstro = dependency("astro") !== undefined;
  const isVite = !isNext && !isAstro && dependency("vite") !== undefined;
  const tailwindMajor = Number(dependency("tailwindcss")?.match(/\d+/)?.[0]);
  const needsTailwind = !(tailwindMajor >= 4);
  const packageManager =
    LOCKFILES.find(([lockfile]) => existsSync(path.join(cwd, lockfile)))?.[1] ??
    "npm";

  greet(
    [
      isNext && "Next.js",
      isAstro && "Astro",
      isVite && "Vite",
      !needsTailwind && `Tailwind CSS v${tailwindMajor}`,
      packageManager,
    ]
      .filter(Boolean)
      .join(", "),
  );

  if (isAstro && (needsTailwind || !dependency("@astrojs/react"))) {
    const run = packageManager === "npm" ? "npx" : packageManager;
    cancel(
      `antlitz needs React and Tailwind CSS v4. Run "${run} astro add react tailwind" first, then this command again.`,
    );
  }

  if (!isNext && !isAstro && !isVite) {
    p.log.warn(
      "Neither Next.js nor Vite detected — continuing with a best-effort Tailwind CSS v4 setup.",
    );
  }

  const packages = ["antlitz"];
  if (needsTailwind) {
    packages.push("tailwindcss@^4");
    if (isNext) packages.push("@tailwindcss/postcss@^4");
    if (isVite) packages.push("@tailwindcss/vite@^4");
    p.log.warn(
      "Tailwind CSS v4 not detected — installing it alongside antlitz.",
    );
  }

  const cssCandidates = isVite
    ? [...VITE_CSS_CANDIDATES, ...NEXT_CSS_CANDIDATES]
    : [...NEXT_CSS_CANDIDATES, ...VITE_CSS_CANDIDATES];

  let cssTarget =
    cssCandidates.find((candidate) => existsSync(path.join(cwd, candidate))) ??
    findTailwindStylesheet(cwd) ??
    (isVite ? "src/index.css" : "app/globals.css");

  if (!options.yes) {
    const stylesheet = await p.text({
      message: "Global stylesheet to configure",
      initialValue: cssTarget,
      validate: (value) =>
        !value || value.trim().length === 0
          ? "A stylesheet path is required."
          : undefined,
    });
    if (p.isCancel(stylesheet)) cancel("Cancelled.");
    cssTarget = stylesheet;

    const change = findStarter(path.join(cwd, cssTarget))
      ? `replace the starter styles in ${cssTarget}`
      : `update ${cssTarget}`;
    const proceed = await p.confirm({
      message: `Install ${packages.join(", ")} with ${packageManager} and ${change}?`,
    });
    if (p.isCancel(proceed) || !proceed) cancel("Cancelled.");
  }

  const spinner = p.spinner();
  spinner.start(`Installing ${packages.join(", ")}`);

  const addCommand = packageManager === "npm" ? "install" : "add";
  const result = spawnSync(packageManager, [addCommand, ...packages], {
    cwd,
    stdio: "inherit",
    shell: process.platform === "win32",
  });

  if (result.status !== 0) {
    spinner.stop("Installation failed.");
    cancel(
      `${packageManager} ${addCommand} exited with code ${result.status ?? "unknown"}`,
    );
  }
  spinner.stop("Dependencies installed.");

  if (
    needsTailwind &&
    isNext &&
    !POSTCSS_CONFIG_CANDIDATES.some((candidate) =>
      existsSync(path.join(cwd, candidate)),
    )
  ) {
    writeFileSync(
      path.join(cwd, "postcss.config.mjs"),
      POSTCSS_CONFIG_CONTENTS,
    );
    p.log.success(
      "Created postcss.config.mjs with the Tailwind CSS v4 plugin.",
    );
  }

  const cssPath = path.join(cwd, cssTarget);
  const starter = findStarter(cssPath);
  const cssResult = starter
    ? replaceStarterStyles(cssPath, isNext)
    : patchGlobalCss(cssPath);

  if (cssResult === "already-configured") {
    p.log.info(`${cssTarget} already imports antlitz/theme.css.`);
  } else if (cssResult === "created") {
    p.log.success(
      `Created ${cssTarget} with Tailwind and antlitz theme imports.`,
    );
    p.log.warn(
      `${cssTarget} is new — import it from your root layout or entry file so its styles load.`,
    );
  } else if (cssResult === "replaced") {
    p.log.success(
      `Replaced the styles of ${starter} in ${cssTarget} with the Tailwind and antlitz theme imports.`,
    );
  } else {
    p.log.success(`Updated ${cssTarget} with the antlitz theme import.`);

    const clashes = findClashes(cssPath);
    if (clashes.length > 0) {
      p.log.warn(
        `${cssTarget} has styles that win over antlitz: ${clashes.join(", ")}. Remove the ones that came with a template.`,
      );
    }
  }

  const viteConfig = VITE_CONFIG_CANDIDATES.map((candidate) =>
    path.join(cwd, candidate),
  ).find((candidate) => existsSync(candidate));

  if (
    needsTailwind &&
    isVite &&
    !(
      viteConfig &&
      readFileSync(viteConfig, "utf8").includes("@tailwindcss/vite")
    )
  ) {
    p.note(VITE_PLUGIN_NOTE, "Add the Tailwind CSS plugin to your Vite config");
  }

  p.outro('Done. Import atoms with: import { Button } from "antlitz";');
}
