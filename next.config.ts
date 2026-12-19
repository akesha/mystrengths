import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Hides the Next.js dev tools badge in the corner. Development only:
  // it never appears in a production build either way.
  devIndicators: false,
  cacheComponents: true,
  partialPrefetching: true,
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
