import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Toaster } from "antlitz";

export const metadata: Metadata = {
  title: "Example",
  robots: { index: false },
};

export default function DemoLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <Toaster />
    </>
  );
}
