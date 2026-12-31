import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

type ContentFolder = "blog" | "sonnets";

/**
 * Reads a plain text file from /content at build time.
 * A blank line starts a new block. Single line breaks are kept.
 * Returns null while the file does not exist or is empty.
 */
export function readTextBlocks(
  folder: ContentFolder,
  slug: string,
): string[] | null {
  const file = path.join(process.cwd(), "content", folder, `${slug}.txt`);
  if (!existsSync(file)) return null;

  const blocks = readFileSync(file, "utf8")
    .replace(/^\uFEFF/, "")
    .replace(/\r\n?/g, "\n")
    .split(/\n[ \t]*\n+/)
    .map((block) => block.replace(/^\n+|\s+$/g, ""))
    .filter((block) => block.trim().length > 0);

  return blocks.length > 0 ? blocks : null;
}
