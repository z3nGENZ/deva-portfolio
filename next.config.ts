import type { NextConfig } from "next";

// STATIC_EXPORT=1 produces a fully static site (out/) for GitHub Pages.
// Without it, the app builds as a standard Next.js server app.
const nextConfig: NextConfig = {
  ...(process.env.STATIC_EXPORT ? { output: "export" as const, trailingSlash: true } : {}),
  images: { unoptimized: true },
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
