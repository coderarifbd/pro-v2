import type { NextConfig } from "next";
import { siteRedirects } from "./lib/redirects";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return siteRedirects;
  },
};

export default nextConfig;
