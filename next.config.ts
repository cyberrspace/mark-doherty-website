import type { NextConfig } from "next";
import { retiredPostSlugs } from "./src/data/retired-posts";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Permanent redirects from the addresses used by the previous website.
  async redirects() {
    return [
      {
        source: "/more-stories-and-essays-mark-has-published",
        destination: "/books",
        permanent: true,
      },
      { source: "/some-unique-sonnets", destination: "/sonnets", permanent: true },
      { source: "/blog1", destination: "/lyrical", permanent: true },
      { source: "/blog/archive", destination: "/blog", permanent: true },
      { source: "/blog/archives/:path*", destination: "/blog", permanent: true },
      { source: "/blog/previous/:path*", destination: "/blog", permanent: true },
      ...retiredPostSlugs.map((slug) => ({
        source: `/blog/${slug}`,
        destination: "/blog",
        permanent: true,
      })),
      {
        source: "/storage/39598/:path*",
        destination: "/documents/the-power-of-tides.pdf",
        permanent: true,
      },
      { source: "/c/cart", destination: "/books", permanent: true },
      // Two older share links used a different spelling from the post address.
      {
        source: "/1/post/2025/12/drifting-with-snowflakes-winter-solstice-2025.html",
        destination: "/blog/winter-solstice-2025-drifting-with-snowflakes",
        permanent: true,
      },
      {
        source: "/1/post/2025/09/swirling-stomclouds-autumn-equinox-2025.html",
        destination: "/blog/autumn-equinox-2025-swirling-stormclouds",
        permanent: true,
      },
      {
        source: "/1/post/:year/:month/:slug.html",
        destination: "/blog/:slug",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
