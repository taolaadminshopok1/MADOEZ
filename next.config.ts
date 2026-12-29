import type { NextConfig } from "next";

const isGhPages = process.env.GITHUB_ACTIONS === "true";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  basePath: isGhPages ? "/MADOEZ" : "",
  assetPrefix: isGhPages ? "/MADOEZ/" : "",
};

export default nextConfig;
