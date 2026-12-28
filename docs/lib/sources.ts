import { readFile } from "node:fs/promises";
import path from "node:path";
import generated from "@/generated/props.json";
import { pages } from "@/lib/pages";

type Prop = {
  name: string;
  type: string;
  required: boolean;
  default?: string;
};

const components: Record<string, Prop[]> = generated;

export function propsOf(component: string) {
  const props = components[component];
  if (!props) {
    throw new Error(`No generated props for ${component}. Run \`pnpm props\`.`);
  }
  return props;
}

export async function readDemo(file: string, name: string) {
  const source = await read(`examples/${file}.tsx`);
  const start = source.indexOf(`export function ${name}(`);
  if (start === -1) {
    throw new Error(`examples/${file}.tsx exports no demo named "${name}".`);
  }
  return source.slice(start, source.indexOf("\n}", start) + 2);
}

export function readPage(href: string) {
  if (href === "/changelog") return read("../CHANGELOG.md");
  return read(
    href === "/" ? "app/introduction.mdx" : `app/(site)${href}/page.mdx`,
  );
}

export async function readHeadings() {
  const entries = await Promise.all(
    pages.map(async ({ href }) => {
      const headings = (await readPage(href)).matchAll(/^## (.+)$/gm);
      return [href, Array.from(headings, ([, text]) => text)] as const;
    }),
  );
  return Object.fromEntries(entries);
}

export async function readExample(name: string) {
  return (await read(`app/demo/${name}/page.tsx`)).trimEnd();
}

export async function readTokens() {
  const css = await read("../src/styles/theme.css");
  const light = parseTokens(css, ":root {");
  const dark = { ...light, ...parseTokens(css, ".dark {") };

  return Object.keys(light).map((name) => ({
    name,
    light: light[name],
    dark: dark[name],
  }));
}

export function read(file: string) {
  return readFile(path.join(process.cwd(), file), "utf8");
}

function parseTokens(css: string, selector: string) {
  const start = css.indexOf(selector);
  const block = css.slice(start, css.indexOf("}", start));
  return Object.fromEntries(
    Array.from(
      block.matchAll(/(--[a-z-]+):\s*(oklch\([^)]*\));/g),
      ([, name, value]) => [name, value],
    ),
  );
}
