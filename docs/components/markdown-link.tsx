"use client";

import { usePathname } from "next/navigation";
import { Link, Text } from "antlitz";
import { markdownPath } from "@/lib/pages";

export function MarkdownLink() {
  return (
    <Text size="sm" className="not-typeset mt-12">
      <Link href={markdownPath(usePathname())}>This page as Markdown</Link>
    </Text>
  );
}
