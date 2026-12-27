/** Tag rules (see CONTEXT.md): what makes two spellings the same Tag, and which Tags are in use. Browser-safe. */
import type { ListedEntry, TagUsage } from "./shared";

export const TAG_MAX = 40;

/**
 * The one way a Tag is written: NFKC, lowercase, hyphens for spaces, no leading `#`. Blank when nothing
 * is left. NFKC alone would take Thai SARA AM (ำ) and Lao AM (ຳ) apart into a pair that looks the same but
 * isn't what a keyboard types, so they are put back together.
 */
export function normalTag(text: string): string {
  return text
    .normalize("NFKC")
    .toLowerCase()
    .replace(/\u0e4d([\u0e48-\u0e4b]?)\u0e32/g, "$1\u0e33")
    .replace(/\u0ecd([\u0ec8-\u0ecb]?)\u0eb2/g, "$1\u0eb3")
    .normalize("NFC") // the steps above can leave accents apart from their letter, or out of order
    .replace(/^[\s#]+|\s+$/g, "")
    .replace(/\s+/g, "-");
}

/** In normal form and in the order given, without blanks and repeats. */
export function normalTags(texts: string[]): string[] {
  return [...new Set(texts.map(normalTag).filter(Boolean))];
}

/** The same Tags with one renamed, in its place and never twice, or taken out when there is no new name. */
export function withTagReplaced(tags: string[], from: string, to?: string): string[] {
  return normalTags(tags.flatMap((tag) => (tag !== from ? [tag] : to === undefined ? [] : [to])));
}

/** What is wrong with a Tag that is too long, if it is. */
export function tagTooLong(tag: string): string | undefined {
  const length = [...tag].length;
  return length > TAG_MAX ? `Tag "${tag}" is ${length} characters; the limit is ${TAG_MAX}` : undefined;
}

/** Every Tag in use with its number of Entries, most used first, then by name. */
export function tagsInUse(entries: Pick<ListedEntry, "tags">[]): TagUsage[] {
  const counts = new Map<string, number>();
  for (const tag of entries.flatMap((entry) => entry.tags)) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  return [...counts]
    .map(([name, entryCount]) => ({ name, entryCount }))
    .sort((a, b) => b.entryCount - a.entryCount || a.name.localeCompare(b.name));
}
