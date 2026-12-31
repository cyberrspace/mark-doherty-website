import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site-config";
import { getAllPosts } from "@/lib/blog";
import { getSonnets } from "@/lib/sonnets";

/** Pages that still hold placeholder text stay out of the sitemap. */
export default function sitemap(): MetadataRoute.Sitemap {
  const sonnetsReady = getSonnets().some((sonnet) => sonnet.stanzas !== null);
  const pages = ["", "/about", "/books", "/lyrical", "/blog", "/contact"];
  if (sonnetsReady) pages.push("/sonnets");

  return [
    ...pages.map((path) => ({ url: `${siteConfig.url}${path}` })),
    ...getAllPosts()
      .filter((post) => post.paragraphs !== null)
      .map((post) => ({
        url: `${siteConfig.url}/blog/${post.slug}`,
        lastModified: post.date,
      })),
  ];
}
