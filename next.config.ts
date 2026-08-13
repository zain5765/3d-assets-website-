import type { NextConfig } from "next";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  reactStrictMode: true,
  outputFileTracingRoot: path.join(__dirname),
  transpilePackages: ["three"],
  outputFileTracingIncludes: {
    "/api/download": ["./private/catalog/**/*"],
  },
};

export default nextConfig;
