import type { BlogEntry } from "@/types";

/**
 * The 2025 and 2026 posts, newest first, with their original titles, dates and
 * addresses. Mark chose to keep these eight. The older addresses redirect to
 * the blog page (see retired-posts.ts). The text of a post lives in content/blog/<slug>.txt.
 *
 * New post: add a line at the top here, then create its text file.
 */
export const blogEntries: BlogEntry[] = [
  {
    slug: "winter-solstice-2026-seeking-spaces",
    title: "Winter Solstice 2026—Seeking Spaces",
    date: "2026-12-13",
  },
  {
    slug: "autumn-equinox-2026-preserving-lyricism",
    title: "Autumn Equinox 2026—Preserving Lyricism",
    date: "2026-09-19",
  },
  {
    slug: "summer-solstice-2026-whispering-pines",
    title: "Summer Solstice 2026—Whispering Pines",
    date: "2026-06-23",
  },
  {
    slug: "vernal-equinox-2026-calming-objectivity",
    title: "Vernal Equinox 2026—Calming Objectivity",
    date: "2026-03-18",
  },
  {
    slug: "winter-solstice-2025-drifting-with-snowflakes",
    title: "Winter Solstice 2025—Drifting With Snowflakes",
    date: "2025-12-21",
  },
  {
    slug: "autumn-equinox-2025-swirling-stormclouds",
    title: "Autumn Equinox 2025—Swirling Stormclouds",
    date: "2025-09-21",
  },
  {
    slug: "summer-solstice-2025-accelerating-changes",
    title: "Summer Solstice 2025—Accelerating Changes",
    date: "2025-06-17",
  },
  {
    slug: "vernal-equinox-2024-finding-peace-amidst-crisis",
    title: "Vernal Equinox 2024—Finding Peace Amidst Crisis",
    date: "2025-03-19",
  },
];
