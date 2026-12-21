import type { ReactNode } from "react";
import { SkipLink, Toaster } from "antlitz";
import { SiteNav } from "@/components/site-nav";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SkipLink />
      <div className="mx-auto flex max-w-5xl flex-col gap-8 px-4 py-6 md:flex-row md:gap-12 md:px-6 md:py-12">
        <SiteNav />
        <main id="main" className="typeset min-w-0 flex-1">
          {children}
        </main>
      </div>
      <Toaster />
    </>
  );
}
