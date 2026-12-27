/** Related Entries (see CONTEXT.md): which Entries are close to one, and why. Browser-safe. */
import { readGitHubLink, repositoryOf, sameRepoSlug } from "./repoSlug";
import { linksIn } from "./searchText";
import { sameCategory, type ListedEntry, type RelatedEntry } from "./shared";
import { tagsInUse } from "./tags";

const MAX_RELATED = 5;

/** The Entries most related to `entry`, strongest reason first. */
export function relatedEntries(entry: ListedEntry, entries: ListedEntry[]): RelatedEntry[] {
  const useOf = new Map(tagsInUse(entries).map(({ name, entryCount }) => [name, entryCount]));
  /** The fewer Entries have a Tag, the more sharing it says. */
  const rarity = (tag: string) => Math.log(1 + entries.length / useOf.get(tag)!);

  return entries
    .filter((other) => !sameRepoSlug(other.repoSlug, entry.repoSlug))
    .map((other) => {
      const sharedTags = entry.tags.filter((tag) => other.tags.includes(tag));
      const linksThere = linksTo(entry, other);
      const linksBack = linksTo(other, entry);
      const sameRepository = isSameRepository(entry, other);
      const reasons = [
        linksThere && "linked from the Description",
        linksBack && "its Description links here",
        sameRepository && "same repository",
        sharedTags.length > 0 && `shared ${sharedTags.length === 1 ? "Tag" : "Tags"} ${sharedTags.map((tag) => `#${tag}`).join(", ")}`,
      ].filter((reason) => reason !== false);
      const strength = [
        Number(linksThere || linksBack),
        Number(sameRepository),
        sharedTags.reduce((sum, tag) => sum + rarity(tag), 0),
        Number(sameCategory(entry.category, other.category)), // only breaks ties: it is no reason
      ];
      return { other, reasons, strength };
    })
    .filter(({ reasons }) => reasons.length > 0)
    .sort((a, b) => strongerFirst(a.strength, b.strength) || a.other.displayName.localeCompare(b.other.displayName))
    .slice(0, MAX_RELATED)
    .map(({ other, reasons }) => ({ repoSlug: other.repoSlug, displayName: other.displayName, reasons }));
}

/** Compares place by place: a later one counts only when all before it are equal. */
function strongerFirst(a: number[], b: number[]): number {
  return a.map((value, i) => b[i]! - value).find((difference) => difference !== 0) ?? 0;
}

function isSameRepository(a: ListedEntry, b: ListedEntry): boolean {
  return sameRepoSlug(repositoryOf(a.repoSlug), repositoryOf(b.repoSlug));
}

/**
 * Whether a Description links to the other Entry's repository, whichever page of it. Between Entries of one
 * repository that would relate them all, so there the link has to be to exactly what the other describes.
 */
function linksTo(from: ListedEntry, to: ListedEntry): boolean {
  const links = linkedRepoSlugs(from);
  if (isSameRepository(from, to)) return links.some((linked) => sameRepoSlug(linked, to.repoSlug));
  return links.some((linked) => sameRepoSlug(repositoryOf(linked), repositoryOf(to.repoSlug)));
}

/** Reading a Description is slow, so its links are kept. */
const linksRead = new WeakMap<ListedEntry, string[]>();

function linkedRepoSlugs(entry: ListedEntry): string[] {
  let found = linksRead.get(entry);
  if (!found) {
    const { description = "" } = entry;
    // Most Descriptions link to no repository, and need no reading.
    const links = /github\.com/i.test(description) ? linksIn(description) : [];
    found = links.flatMap((link) => readGitHubLink(link)?.repoSlug ?? []);
    linksRead.set(entry, found);
  }
  return found;
}
