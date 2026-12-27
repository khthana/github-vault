/** Gaps (see CONTEXT.md): what an Entry can lack, and which Entries have Gaps. Browser-safe. */
import { browseEntries, DEFAULT_BROWSE } from "./browse";
import { sameCategory, type Entry } from "./shared";

export const GAPS = ["summary", "description", "tags"] as const;
export type Gap = (typeof GAPS)[number];

/** For use in a sentence: "without a Summary". */
export const GAP_NAMES: Record<Gap, string> = { summary: "a Summary", description: "a Description", tags: "Tags" };

/** What to put in the empty fields of one Entry. */
export type GapFill = { repoSlug: string } & Partial<Pick<Entry, Gap>>;

export interface EntryWithGaps {
  entry: Entry;
  missing: Gap[];
}

export function gapsOf(entry: Entry): Gap[] {
  return GAPS.filter((gap) => (gap === "tags" ? entry.tags.length === 0 : entry[gap].trim() === ""));
}

/** The Entries with Gaps, Category by Category in the curator's order, so that similar ones are together. */
export function entriesWithGaps(entries: Entry[], categories: string[]): EntryWithGaps[] {
  const byName = browseEntries(entries, DEFAULT_BROWSE).map(({ entry }) => ({ entry, missing: gapsOf(entry) }));
  const position = ({ category }: Entry) => categories.findIndex((name) => sameCategory(name, category));
  return byName.filter(({ missing }) => missing.length > 0).sort((a, b) => position(a.entry) - position(b.entry));
}
