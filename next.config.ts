import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { unoptimized: true },
  output: "export",
  basePath: process.env.GITHUB_ACTIONS ? "/motion-simulation" : "",
};

export default nextConfig;
