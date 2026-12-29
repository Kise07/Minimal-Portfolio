import type { NextConfig } from "next";

import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: false,
  // mdx extensions
  pageExtensions: ["jsx", "js", "ts", "tsx", "mdx"],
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

const withMDX = createMDX({});

export default withMDX(nextConfig);
