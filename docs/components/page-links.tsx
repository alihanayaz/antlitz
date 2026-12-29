"use client";

import { usePathname } from "next/navigation";
import { Link, Text } from "antlitz";
import { markdownPath, repositoryUrl } from "@/lib/pages";

export function PageLinks() {
  const pathname = usePathname();
  const [, component] = pathname.match(/^\/components\/(.+)$/) ?? [];

  return (
    <Text
      size="sm"
      className="not-typeset mt-12 flex flex-wrap gap-x-6 gap-y-2"
    >
      <Link href={markdownPath(pathname)}>This page as Markdown</Link>
      {component && (
        <Link
          href={`${repositoryUrl}/blob/master/src/components/${component}.tsx`}
        >
          Source on GitHub
        </Link>
      )}
    </Text>
  );
}
