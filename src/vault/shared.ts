/** Vault types and rules shared with the browser UI (no Node imports here). */

export interface Entry {
  /** `owner/repo[/folder…]` in its original casing; compare case-insensitively. */
  repoSlug: string;
  url: string;
  displayName: string;
  category: string;
  /** In normal form (see `normalTag`) and without repeats; empty when there are none. */
  tags: string[];
  summary: string;
  addedDate: string;
  description: string;
}

/**
 * What GitHub reported about an Entry's repository at the last refresh. When the repository was not found,
 * nothing else is known; without a language or license, GitHub sees none.
 */
export interface GitHubFacts {
  /** The date of that refresh, YYYY-MM-DD. */
  checked: string;
  /** What GitHub did not find: the repository, or only the Entry's folder in it. */
  notFound?: "repository" | "folder";
  /** `owner/repo` at that time, which differs from the Entry's after a rename. */
  fullName?: string;
  stars?: number;
  language?: string;
  license?: string;
  /** YYYY-MM-DD */
  lastPush?: string;
  archived?: boolean;
}

/** An Entry as shown: with its GitHub Facts, once its repository has been checked. */
export type EntryWithFacts = Entry & { gitHubFacts?: GitHubFacts };

export interface NewEntry {
  url: string;
  displayName?: string;
  summary?: string;
  category: string;
  tags?: string[];
  description?: string;
}

/** Fields an edit may change; anything left out stays as it was. */
export type EntryChanges = Partial<Pick<Entry, "url" | "displayName" | "summary" | "category" | "tags" | "description">>;

/** A Category (its name) together with how many Entries use it. */
export interface CategoryUsage {
  name: string;
  entryCount: number;
}

/** A Tag together with how many Entries have it. */
export interface TagUsage {
  name: string;
  entryCount: number;
}

/** "1 Entry", "2 Entries". */
export function entryCountText(count: number): string {
  return `${count} ${count === 1 ? "Entry" : "Entries"}`;
}

export const SUMMARY_MAX = 300;

export const VAULT_ERROR_CODES = [
  "invalid-url",
  "duplicate-entry",
  "unknown-category",
  "summary-too-long",
  "tag-too-long",
  "blank-tag",
  "unknown-tag",
  "tag-in-use",
  "entry-not-found",
  "field-not-empty",
  "invalid-category-name",
  "duplicate-category",
  "category-in-use",
  "invalid-vault",
  "invalid-date",
  "repository-not-found",
  "folder-not-found",
  "github-rate-limited",
  "github-unavailable",
] as const;
export type VaultErrorCode = (typeof VAULT_ERROR_CODES)[number];

/**
 * One Unsynced Change, compared with the Vault as last pulled from GitHub. A URL correction shows
 * as the old Repo Slug deleted and the new one added.
 */
export type UnsyncedChange =
  | { kind: "entry"; action: "add" | "edit" | "delete"; repoSlug: string }
  | { kind: "category"; action: "add" | "remove"; name: string }
  /** The Category list changed in another way, e.g. reordered or hand-edited beyond reading. */
  | { kind: "category-list" };

/** How a Sync ended. Every outcome except "synced" leaves the Unsynced Changes in place. */
export type SyncResult =
  /**
   * `published`: Unsynced Changes published. `pulled`: data files changed by the pull.
   * `warning`: Sync succeeded but other local work needs attention.
   */
  | { status: "synced"; published: number; pulled: number; warning?: string }
  | { status: "conflict"; files: string[]; message: string }
  /** Only when the Sync was limited to approved Entries: something else would have been published with them. */
  | { status: "not-approved"; message: string }
  | { status: "no-remote" | "auth-failed" | "network-failed" | "failed"; message: string };

/** One line per change, as used in commit messages: `Add facebook/react`, `Remove Category "RAG"`. */
export function describeChange(change: UnsyncedChange): string {
  switch (change.kind) {
    case "entry":
      return `${capitalised(change.action)} ${change.repoSlug}`;
    case "category":
      return `${capitalised(change.action)} Category "${change.name}"`;
    case "category-list":
      return "Edit the Category list";
  }
}

function capitalised(word: string): string {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

/** Something wrong in a data file (e.g. after a hand edit on github.com). */
export interface ValidationProblem {
  /** The data file, e.g. `entries/facebook__react.md` or `categories.yml`. */
  file: string;
  message: string;
}

/** Something wrong in a file that, unlike a Validation Problem, stops nothing. */
export interface FileWarning {
  file: string;
  message: string;
}

/** An Entry whose Description may still be missing: the public site shows the list before those have loaded. */
export type ListedEntry = Omit<EntryWithFacts, "description"> & {
  description?: string;
  /** Worked out at build time for the public site, since it takes the Descriptions; the editor does it when needed. */
  related?: RelatedEntry[];
};

/** An Entry close to another one, with the reasons in words, strongest first. */
export interface RelatedEntry {
  repoSlug: string;
  displayName: string;
  reasons: string[];
}

/** What the site loads first: everything but the Descriptions, and the name of the file that holds them. */
export interface SnapshotListing {
  categories: CategoryUsage[];
  entries: (Omit<EntryWithFacts, "description"> & { related: RelatedEntry[] })[];
  descriptionsFile: string;
}

/** Descriptions by Repo Slug, spelled as in the listing. */
export type SnapshotDescriptions = Record<string, string>;

/** Everything the public read-only site shows, as two JSON documents built together at deploy time. */
export interface VaultSnapshot {
  listing: SnapshotListing;
  descriptions: SnapshotDescriptions;
}

/** The listing's file name, next to index.html in the published site. */
export const LISTING_FILE = "listing.json";

/** Whole Entries again, once the Descriptions are there. */
export function withDescriptions(entries: ListedEntry[], descriptions: SnapshotDescriptions): (ListedEntry & Entry)[] {
  return entries.map((entry) => ({ ...entry, description: descriptions[entry.repoSlug] ?? "" }));
}

/** Category names are unique ignoring letter case. */
export function sameCategory(a: string, b: string): boolean {
  return a.toLowerCase() === b.toLowerCase();
}

/** Shortens to at most `max` characters (not UTF-16 units), ending with "…" when cut. */
export function shortenTo(max: number, text: string): string {
  const characters = [...text];
  return characters.length > max ? `${characters.slice(0, max - 1).join("")}…` : text;
}

/** Line breaks (and the spaces around them) become single spaces. */
export function oneLine(text: string): string {
  return text.replace(/\s*[\r\n]+\s*/g, " ").trim();
}
