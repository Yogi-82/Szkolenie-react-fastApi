import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images-assets.nasa.gov",
        pathname: "/**",
      },
    ],
  },
  async rewrites() {
    return [
      {
        source: "/o-nas",
        destination: "/about",
      },
      {
        source: "/kontakt",
        destination: "/contact",
      },
      {
        source: "/api/nasa/:path*",
        destination: "http://127.0.0.1:8000/:path*",
      },
    ];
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
