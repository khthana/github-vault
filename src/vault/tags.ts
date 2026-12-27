/** Tag rules (see CONTEXT.md): what makes two spellings the same Tag, and which Tags are in use. Browser-safe. */
import type { Entry, TagUsage } from "./shared";

export const TAG_MAX = 40;

/**
 * The one way a Tag is written: NFKC, lowercase, hyphens for spaces, no leading `#`. Blank when nothing
 * is left. NFKC alone would take Thai SARA AM (ำ) apart into a pair that looks the same but isn't what a
 * keyboard types, so it is put back together.
 */
export function normalTag(text: string): string {
  return text
    .normalize("NFKC")
    .toLowerCase()
    .normalize("NFKC") // lowercasing can leave a letter and its accent apart
    .replace(/\u0e4d([\u0e48-\u0e4b]?)\u0e32/g, "$1\u0e33")
    .replace(/^[\s#]+|\s+$/g, "")
    .replace(/\s+/g, "-");
}

/** In normal form and in the order given, without blanks and repeats. */
export function normalTags(texts: string[]): string[] {
  return [...new Set(texts.map(normalTag).filter(Boolean))];
}

export function tagLength(tag: string): number {
  return [...tag].length;
}

/** Every Tag in use with its number of Entries, most used first, then by name. */
export function tagsInUse(entries: Entry[]): TagUsage[] {
  const counts = new Map<string, number>();
  for (const tag of entries.flatMap((entry) => entry.tags)) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  return [...counts]
    .map(([name, entryCount]) => ({ name, entryCount }))
    .sort((a, b) => b.entryCount - a.entryCount || a.name.localeCompare(b.name));
}
