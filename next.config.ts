import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: { bodySizeLimit: "14mb" },
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "github.com", pathname: "/user-attachments/assets/**" },
      { protocol: "https", hostname: "raw.githubusercontent.com", pathname: "/disha2093/**" },
      { protocol: "https", hostname: "private-user-images.githubusercontent.com", pathname: "/**" },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
