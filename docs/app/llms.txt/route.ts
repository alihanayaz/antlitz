import { pageSummary } from "@/lib/markdown";
import { markdownPath, sections, siteUrl } from "@/lib/pages";
import antlitz from "../../../package.json";

export const dynamic = "force-static";

export async function GET() {
  const lists = await Promise.all(
    sections.map(async ({ title, items }) => {
      const lines = await Promise.all(
        items.map(
          async ({ name, href }) =>
            `- [${name}](${siteUrl}${markdownPath(href)}): ${await pageSummary(href)}`,
        ),
      );
      return `## ${title}\n\n${lines.join("\n")}\n`;
    }),
  );

  return new Response(
    [
      `# ${antlitz.name}\n`,
      `> ${antlitz.description}\n`,
      `These pages describe version ${antlitz.version} for React 19 and Tailwind CSS 4. Minor versions may change the API. Each page has the props of a component and the code of its examples.\n`,
      ...lists,
    ].join("\n"),
  );
}
