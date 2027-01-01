import type { Metadata } from "next";
import type { ReactNode } from "react";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import { ThemeProvider } from "next-themes";
import { SkipLink } from "antlitz";
import { siteUrl } from "@/lib/pages";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "antlitz", template: "%s · antlitz" },
  description:
    "A minimal neo-grotesque design system with atomic components and design tokens. Built for React and Tailwind CSS.",
  alternates: { canonical: "./" },
  openGraph: { type: "website", siteName: "antlitz" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <SkipLink />
        <ThemeProvider attribute="class" disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
