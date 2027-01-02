import { markdownPath, pages, siteUrl } from "@/lib/pages";
import {
  propsOf,
  readDemo,
  readExample,
  readPage,
  readTokens,
} from "@/lib/sources";
import { themeCss } from "@/lib/theme-css";

const hrefs = pages.map(({ href }) => href);
const blocks = /^(```[\s\S]*?^```|<[A-Z][^>]*\/>)$/m;

export const markdownPaths = hrefs.map(markdownPath);

export async function pageAsMarkdown(markdownFile: string) {
  const href = hrefs.find((href) => markdownPath(href) === markdownFile);
  if (!href) throw new Error(`There is no page for ${markdownFile}.`);

  const source = await readPage(href);
  const parts = await Promise.all(source.split(blocks).map(partAsMarkdown));
  const title = href === "/" ? "# antlitz\n\n" : "";
  const body = parts.join("").replace(/\n{3,}/g, "\n\n");

  return `${title}${body.trim()}\n`;
}

export async function pageSummary(href: string) {
  if (href === "/") return "Reasons to use it, installation and first steps.";

  const markdown = await pageAsMarkdown(markdownPath(href));
  const [, summary] = markdown.split("\n\n");
  return summary.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\s+/g, " ");
}

function partAsMarkdown(part: string) {
  if (part.startsWith("```")) return part;
  if (part.startsWith("<")) return tagAsMarkdown(part);
  return proseAsMarkdown(part);
}

function tagAsMarkdown(tag: string) {
  const [name] = tag.match(/\w+/)!;
  const component = components[name];
  if (!component) throw new Error(`<${name}> has no Markdown version.`);

  const props = Array.from(
    tag.matchAll(/(\w+)="([^"]*)"/g),
    ([, key, value]) => [key, value],
  );
  return component(Object.fromEntries(props));
}

function proseAsMarkdown(prose: string) {
  return prose
    .replace(/^(import|export) .*\n/gm, "")
    .replace(/\]\((\/[^)#]*)(#[^)]*)?\)/g, (_, href: string, hash = "") => {
      const target = hrefs.includes(href) ? markdownPath(href) : href;
      return `](${siteUrl}${target}${hash})`;
    });
}

const components: Record<
  string,
  (props: Record<string, string>) => string | Promise<string>
> = {
  Preview: async ({ file, name }) => codeBlock(await readDemo(file, name)),
  ExampleCode: async ({ name }) => codeBlock(await readExample(name)),
  ExampleFrame: ({ name }) => `[See the page](${siteUrl}/demo/${name})`,
  PropsTable: ({ component }) => {
    const props = propsOf(component);
    if (props.length === 0) return `\`${component}\` has no props of its own.`;

    return `### ${component}\n\n${table(
      ["Prop", "Type", "Default"],
      props.map((prop) => [
        `\`${prop.name}\`${prop.required ? " (required)" : ""}`,
        `\`${prop.type}\``,
        prop.default ? `\`${prop.default}\`` : "",
      ]),
    )}`;
  },
  ThemeTrial: () => codeBlock(themeCss(), "css"),
  TokenTable: async () =>
    table(
      ["Token", "Light", "Dark"],
      (await readTokens()).map(({ name, light, dark }) => [
        `\`${name}\``,
        `\`${light}\``,
        `\`${dark}\``,
      ]),
    ),
  Downloads: ({ name }) =>
    [`${name}.svg`, `${name}-dark.svg`]
      .map((file) => `- [${file}](${siteUrl}/${file})`)
      .join("\n"),
  Grid: () => "",
  Formats: () => "",
};

function codeBlock(code: string, language = "tsx") {
  return `\`\`\`${language}\n${code}\n\`\`\``;
}

function table(head: string[], rows: string[][]) {
  return [head, head.map(() => "---"), ...rows]
    .map((cells) => cells.map((cell) => cell.replaceAll("|", "\\|")))
    .map((cells) => `| ${cells.join(" | ")} |`)
    .join("\n");
}
