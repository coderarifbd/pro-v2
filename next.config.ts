import type { NextConfig } from "next";
import { permanentRedirects } from "./lib/redirects";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return permanentRedirects;
  },
};

export default nextConfig;
