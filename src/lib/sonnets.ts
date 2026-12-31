import { sonnets } from "@/data/sonnets";
import { readTextBlocks } from "@/lib/content";
import type { Sonnet } from "@/types";

export function getSonnets(): Sonnet[] {
  return sonnets.map((entry) => ({
    ...entry,
    stanzas:
      readTextBlocks("sonnets", entry.slug)?.map((block) =>
        block.split("\n"),
      ) ?? null,
  }));
}
