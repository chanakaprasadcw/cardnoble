import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.cardnoble.com",
      },
      {
        protocol: "https",
        hostname: "cardnoble.com",
      },
    ],
  },
};

export default nextConfig;
