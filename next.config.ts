import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: false,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "plus.unsplash.com" },
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "i.scdn.co" },
      {
        protocol: "https",
        hostname: "pub-d3c342b4d8e242deb0f60d25f55981ac.r2.dev",
      },
    ],
  },
};

export default nextConfig;
