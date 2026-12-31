import { blogEntries } from "@/data/blog";
import { readTextBlocks } from "@/lib/content";
import type { BlogEntry, BlogPost } from "@/types";

const EXCERPT_LENGTH = 190;

function toExcerpt(paragraphs: string[]): string {
  const text = paragraphs.join(" ").replace(/\s+/g, " ").trim();
  if (text.length <= EXCERPT_LENGTH) return text;
  const cut = text.slice(0, EXCERPT_LENGTH);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:.\s]+$/, "")}…`;
}

function toPost(entry: BlogEntry): BlogPost {
  const paragraphs = readTextBlocks("blog", entry.slug);
  return {
    ...entry,
    paragraphs,
    excerpt: paragraphs ? toExcerpt(paragraphs) : null,
  };
}

/** Stops a line from starting with the dash inside a title. */
export function displayTitle(title: string): string {
  return title.replace(/—/g, "\u2060—");
}

export function getAllPosts(): BlogPost[] {
  return blogEntries
    .map(toPost)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(slug: string): BlogPost | undefined {
  const entry = blogEntries.find((item) => item.slug === slug);
  return entry ? toPost(entry) : undefined;
}

export function getPostsByYear(): { year: string; posts: BlogPost[] }[] {
  const years = new Map<string, BlogPost[]>();
  for (const post of getAllPosts()) {
    const year = post.date.slice(0, 4);
    years.set(year, [...(years.get(year) ?? []), post]);
  }
  return [...years].map(([year, posts]) => ({ year, posts }));
}
