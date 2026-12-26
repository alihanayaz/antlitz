import { markdownPaths, pageAsMarkdown } from "@/lib/markdown";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return markdownPaths.map((path) => ({ page: path.slice(1).split("/") }));
}

export async function GET(
  _: Request,
  { params }: { params: Promise<{ page: string[] }> },
) {
  const { page } = await params;

  return new Response(await pageAsMarkdown(`/${page.join("/")}`), {
    headers: { "content-type": "text/markdown; charset=utf-8" },
  });
}
