import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // TEMPORARY: mock images only. Replace with the real image host/CDN later.
    remotePatterns: [
      { protocol: "https", hostname: "picsum.photos" },
      { protocol: "https", hostname: "fastly.picsum.photos" },
    ],
  },
};

export default nextConfig;