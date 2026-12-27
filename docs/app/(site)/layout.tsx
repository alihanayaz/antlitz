import type { ReactNode } from "react";
import { Toaster } from "antlitz";
import { MarkdownLink } from "@/components/markdown-link";
import { OnThisPage } from "@/components/on-this-page";
import { Search } from "@/components/search";
import { SiteNav } from "@/components/site-nav";
import { readHeadings } from "@/lib/sources";

export default async function SiteLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      <div className="mx-auto flex max-w-5xl flex-col gap-8 px-4 py-6 md:flex-row md:gap-12 md:px-6 md:py-12 xl:max-w-312">
        <SiteNav />
        <main id="main" className="typeset min-w-0 flex-1">
          {children}
          <MarkdownLink />
        </main>
        <OnThisPage headings={await readHeadings()} />
      </div>
      <Search />
      <Toaster />
    </>
  );
}
