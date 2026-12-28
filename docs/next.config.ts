import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  pageExtensions: ["ts", "tsx", "mdx"],
  images: { unoptimized: true },
};

export default createMDX({
  extension: /\.mdx?$/,
  options: { remarkPlugins: ["remark-gfm"] },
})(nextConfig);
