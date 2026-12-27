/** Related Entries (see CONTEXT.md): which Entries are close to one, and why. Browser-safe. */
import { readGitHubLink, repositoryOf, sameRepository, sameRepoSlug } from "./repoSlug";
import { linksIn } from "./searchText";
import { sameCategory, type ListedEntry, type RelatedEntry } from "./shared";
import { tagsInUse } from "./tags";

export const RELATED_MAX = 5;

/** The Entries most related to `entry`, strongest reason first. */
export function relatedEntries(entry: ListedEntry, entries: ListedEntry[]): RelatedEntry[] {
  const useOf = new Map(tagsInUse(entries).map(({ name, entryCount }) => [name, entryCount]));
  /** The fewer Entries have a Tag, the more sharing it says. */
  const rarity = (tag: string) => Math.log(1 + entries.length / useOf.get(tag)!);

  return entries
    .filter((other) => !sameRepoSlug(other.repoSlug, entry.repoSlug))
    .map((other) => {
      const sharedTags = entry.tags.filter((tag) => other.tags.includes(tag));
      const linkThere = linkStrength(entry, other);
      const linkBack = linkStrength(other, entry);
      const oneRepository = sameRepository(entry.repoSlug, other.repoSlug);
      const reasons = [
        linkThere > 0 && "linked from the Description",
        linkBack > 0 && "its Description links here",
        oneRepository && "same repository",
        sharedTags.length > 0 && `shared ${sharedTags.length === 1 ? "Tag" : "Tags"} ${sharedTags.map((tag) => `#${tag}`).join(", ")}`,
      ].filter((reason) => reason !== false);
      const strength = [
        Math.max(linkThere, linkBack),
        Number(oneRepository),
        // Added in order of size: another order can round differently, and equal sums have to be equal.
        sharedTags.map(rarity).sort((a, b) => a - b).reduce((sum, value) => sum + value, 0),
        Number(sameCategory(entry.category, other.category)), // only breaks ties: it is no reason
      ];
      return { other, reasons, strength };
    })
    .filter(({ reasons }) => reasons.length > 0)
    .sort((a, b) => strongerFirst(a.strength, b.strength) || byName(a.other, b.other))
    .slice(0, RELATED_MAX)
    .map(({ other, reasons }) => ({ repoSlug: other.repoSlug, displayName: other.displayName, reasons }));
}

/** Always by the same language's rules, so that the build, the editor and Claude Code agree on which five to list. */
function byName(a: ListedEntry, b: ListedEntry): number {
  return a.displayName.localeCompare(b.displayName, "en") || a.repoSlug.localeCompare(b.repoSlug, "en");
}

/** Compares place by place: a later one counts only when all before it are equal. */
function strongerFirst(a: number[], b: number[]): number {
  return a.map((value, i) => b[i]! - value).find((difference) => difference !== 0) ?? 0;
}

/**
 * 0 when a Description doesn't link to the other Entry's repository, 1 when it links to any page of it, and 2 when
 * the link goes to what the other Entry itself describes. Between Entries of one repository only 2 counts, since
 * otherwise one link to the repository would be a link to each of its folders.
 */
function linkStrength(from: ListedEntry, to: ListedEntry): 0 | 1 | 2 {
  const links = linkedRepoSlugs(from);
  if (links.some((linked) => sameRepoSlug(linked, to.repoSlug) || isInsideFolder(linked, to.repoSlug))) return 2;
  if (sameRepository(from.repoSlug, to.repoSlug)) return 0;
  return links.some((linked) => sameRepository(linked, to.repoSlug)) ? 1 : 0;
}

function isInsideFolder(repoSlug: string, folder: string): boolean {
  return folder !== repositoryOf(folder) && repoSlug.toLowerCase().startsWith(`${folder.toLowerCase()}/`);
}

/** Reading a Description is slow, so its links are kept. */
const linksRead = new WeakMap<ListedEntry, string[]>();

function linkedRepoSlugs(entry: ListedEntry): string[] {
  let found = linksRead.get(entry);
  if (!found) {
    const { description = "" } = entry;
    // Most Descriptions link to no repository, and need no reading.
    const links = /github\.com/i.test(description) ? linksIn(description) : [];
    found = links.flatMap((link) => (readGitHubLink(link) ?? readGitHubLink(withoutSubPage(link)))?.repoSlug ?? []);
    linksRead.set(entry, found);
  }
  return found;
}

/** The address of the repository alone, for a page of it whose own address can't be read. */
function withoutSubPage(address: string): string {
  return address.split("/").slice(0, 5).join("/");
}
