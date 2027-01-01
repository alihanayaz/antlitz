import type { Metadata } from "next";
import { pageSummary } from "@/lib/markdown";
import { pages } from "@/lib/pages";

export async function pageMetadata(name: string): Promise<Metadata> {
  const page = pages.find((page) => page.name === name);
  if (!page) throw new Error(`docs/lib/pages.ts has no page named "${name}".`);

  const summary = await pageSummary(page.href);
  return { title: name, description: summary.replace(/[`_]/g, "") };
}
