/**
 * What the editor's add and edit forms work out, and the link and bookmarklet that open the add form.
 * Browser-safe, and not part of the public site.
 */
import { readGitHubLink, sameRepository, sameRepoSlug } from "./repoSlug";
import type { Entry, EntryChanges } from "./shared";

/** The fields of the form, for a new Entry and for one being edited. */
export type EntryFields = Required<EntryChanges>;

export const BLANK_FIELDS: EntryFields = { url: "", displayName: "", category: "", tags: [], summary: "", description: "" };

/** Only what is different now, so that saving leaves alone what was changed elsewhere in the meantime. */
export function changedFields(before: EntryFields, now: EntryFields): EntryChanges {
  const names = Object.keys(BLANK_FIELDS) as (keyof EntryFields)[];
  const changed = names.filter((name) => JSON.stringify(now[name]) !== JSON.stringify(before[name]));
  return Object.fromEntries(changed.map((name) => [name, now[name]]));
}

const ADD_PATH = "#/add";

/** The link that opens the add form with a URL filled in: `#/add?url=…`. */
export function addFormHash(url: string): string {
  return `${ADD_PATH}?url=${encodeURIComponent(url)}`;
}

/** The URL a link to the add form carries, blank if it has none; undefined for any other link. */
export function urlToAdd(hash: string): string | undefined {
  const [path = "", ...query] = hash.split("?");
  return path === ADD_PATH ? (new URLSearchParams(query.join("?")).get("url") ?? "") : undefined;
}

/**
 * A bookmark that opens this editor's add form, in a new tab, with the URL of the page it is clicked on.
 * `editor` is the editor's origin.
 */
export function bookmarkletFor(editor: string): string {
  const form = JSON.stringify(`${editor}/${addFormHash("")}`);
  // Without `void`, the page would be replaced by what `open` returns.
  return `javascript:${encodeURIComponent(`void open(${form}+encodeURIComponent(location.href),"_blank","noopener")`)}`;
}

/** The Entry a URL would duplicate, and the Entries for other parts of the same repository. */
export function alreadyInVault(url: string, entries: Entry[]): { same?: Entry; sameRepository: Entry[] } {
  const repoSlug = readGitHubLink(url)?.repoSlug;
  if (repoSlug === undefined) return { sameRepository: [] };
  const same = entries.find((entry) => sameRepoSlug(entry.repoSlug, repoSlug));
  return { same, sameRepository: entries.filter((entry) => entry !== same && sameRepository(entry.repoSlug, repoSlug)) };
}
