import type { NextConfig } from "next";

// BASE_PATH is set by the GitHub Pages workflow (e.g. /portfolio). Locally it is empty.
const basePath = process.env.BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
